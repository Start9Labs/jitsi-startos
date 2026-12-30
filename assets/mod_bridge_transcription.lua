-- Starts bridge-native transcription in every room and reports who is speaking.
-- Load it on each MUC component whose rooms are transcribed.
--
-- The bridge streams audio labelled with endpoint IDs only. The transcription
-- service learns the names behind them from the POSTs made here.
--
-- Environment:
--   TRANSCRIPTION_AUTO               "1" starts transcription with the room
--   TRANSCRIPTION_PARTICIPANTS_URL   where to POST participants; unset for none
--   TRANSCRIPTION_AUTHORIZATION      Authorization header of those POSTs
--   XMPP_MUC_DOMAIN                  the MUC component of the main rooms
local http = require 'net.http';
local jid = require 'util.jid';
local json = require 'util.json';
local util = module:require 'util';
local is_admin = util.is_admin;
local is_healthcheck_room = util.is_healthcheck_room;

local MAX_ATTEMPTS = 5;
local RETRY_DELAY = 2;

local function env(name)
    local value = os.getenv(name);
    return value ~= '' and value or nil;
end

local auto = env('TRANSCRIPTION_AUTO') == '1';
local url = env('TRANSCRIPTION_PARTICIPANTS_URL');
local main_muc = env('XMPP_MUC_DOMAIN');
local headers = {
    ['Authorization'] = env('TRANSCRIPTION_AUTHORIZATION');
    ['Content-Type'] = 'application/json';
};

-- The caller must have no POST in flight for the participant.
local function post_latest(participant, attempt)
    local update = participant.latest;
    participant.in_flight = true;
    http.request(url, { method = 'POST', headers = headers, body = json.encode(update) }, function(_, code)
        participant.in_flight = false;
        if code < 200 or code >= 300 then
            module:log('warn', 'Participant report answered %s (attempt %d)', code, attempt);
        end
        if participant.latest ~= update then
            post_latest(participant, 1);
        elseif (code == 0 or code >= 500) and attempt < MAX_ATTEMPTS then
            module:add_timer(RETRY_DELAY * attempt, function()
                if participant.latest == update then
                    post_latest(participant, attempt + 1);
                end
            end);
        end
    end);
end

-- The room a breakout room belongs to and the breakout room's name, or nil for
-- any other room.
local function find_main_room(room)
    local muc = main_muc ~= module.host and prosody.hosts[main_muc].modules.muc;
    for candidate in muc and muc.each_room() or function() end do
        local name = (candidate._data.breakout_rooms or {})[room.jid];
        if name then
            return candidate, name;
        end
    end
end

local function report(room, occupant, presence)
    if is_healthcheck_room(room.jid) or is_admin(occupant.bare_jid) then
        return;
    end
    local name = presence:get_child_text('nick', 'http://jabber.org/protocol/nick');
    if name == '' then
        name = nil;
    end
    room.transcription_participants = room.transcription_participants or {};
    local participant = room.transcription_participants[occupant.nick];
    if participant and participant.present and participant.latest.name == name then
        return;
    end
    if not participant then
        participant = {};
        room.transcription_participants[occupant.nick] = participant;
    end
    participant.present = true;

    local main_room, breakout_name = find_main_room(room);
    participant.latest = {
        meeting_id = room._data.meetingId;
        room_name = jid.node((main_room or room).jid);
        breakout_name = breakout_name;
        -- The bridge's endpoint ID is the occupant's MUC nickname.
        endpoint_id = jid.resource(occupant.nick);
        name = name;
    };
    if not participant.in_flight then
        post_latest(participant, 1);
    end
end

if auto then
    -- After mod_room_metadata_component, which creates jitsiMetadata at -1.
    module:hook('muc-room-created', function(event)
        local room = event.room;
        if is_healthcheck_room(room.jid) then
            return;
        end
        room.jitsiMetadata = room.jitsiMetadata or {};
        room.jitsiMetadata.recording = room.jitsiMetadata.recording or {};
        room.jitsiMetadata.recording.isTranscribingEnabled = true;
    end, -2);
end

if url then
    -- Prosody broadcasts first presence as well as later name changes.
    module:hook('muc-broadcast-presence', function(event)
        if event.occupant and event.stanza.attr.type == nil then
            report(event.room, event.occupant, event.stanza);
        end
    end, -2);
    module:hook('muc-occupant-left', function(event)
        local participants = event.room.transcription_participants;
        local participant = participants and participants[event.occupant.nick];
        if participant then
            participant.present = false;
        end
    end);
end
