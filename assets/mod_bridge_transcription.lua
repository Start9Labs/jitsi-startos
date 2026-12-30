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
local timer = require 'util.timer';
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

local function post(body, attempt)
    http.request(url, { method = 'POST', headers = headers, body = body }, function(_, code)
        if code >= 200 and code < 300 then
            return;
        end
        module:log('warn', 'Participant report answered %s (attempt %d)', code, attempt);
        if (code == 0 or code >= 500) and attempt < MAX_ATTEMPTS then
            timer.add_task(RETRY_DELAY * attempt, function() post(body, attempt + 1); end);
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
    local name = presence and presence:get_child_text('nick', 'http://jabber.org/protocol/nick') or '';
    -- The bridge's endpoint ID is the occupant's nickname in the room.
    local endpoint_id = jid.resource(occupant.nick);
    room.transcription_names = room.transcription_names or {};
    if room.transcription_names[endpoint_id] == name then
        return;
    end
    room.transcription_names[endpoint_id] = name;

    local main_room, breakout_name = find_main_room(room);
    post(json.encode({
        meeting_id = room._data.meetingId;
        room_name = jid.node((main_room or room).jid);
        breakout_name = breakout_name;
        endpoint_id = endpoint_id;
        name = name ~= '' and name or nil;
    }), 1);
end

if auto then
    -- After mod_room_metadata_component, which creates jitsiMetadata at -1.
    module:hook('muc-room-created', function(event)
        local room = event.room;
        if is_healthcheck_room(room.jid) then
            return;
        end
        room.jitsiMetadata = room.jitsiMetadata or {};
        room.jitsiMetadata.recording = { isTranscribingEnabled = true };
    end, -2);
end

if url then
    module:hook('muc-occupant-joined', function(event)
        report(event.room, event.occupant, event.occupant:get_presence() or event.stanza);
    end, -2);
    -- Every later presence, which is how a participant changes name.
    module:hook('muc-broadcast-presence', function(event)
        if event.occupant and event.stanza.attr.type == nil then
            report(event.room, event.occupant, event.stanza);
        end
    end, -2);
end
