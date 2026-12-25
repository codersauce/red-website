-- Finds a noted line again after the file has changed. No editor calls in here,
-- so every rule can be tested with plain lists of lines.
local M = {}

-- Remember the line and its two neighbors. Lines are zero-based, as in Red.
function M.at(lines, line)
    return {
        line = line,
        text = lines[line + 1],
        before = lines[line] or "",
        after = lines[line + 2] or "",
    }
end

-- How many of the two neighbors still match at this line?
local function neighbors(lines, line, anchor)
    local count = 0
    if (lines[line] or "") == anchor.before then
        count = count + 1
    end
    if (lines[line + 2] or "") == anchor.after then
        count = count + 1
    end
    return count
end

-- Returns the line the anchor points at now, or nil when it is gone.
function M.find(lines, anchor)
    -- An early note knows only its line number. Trust it.
    if anchor.text == nil then
        return lines[anchor.line + 1] and anchor.line
    end

    -- Still between the same neighbors: untouched, or edited in place.
    if lines[anchor.line + 1] and neighbors(lines, anchor.line, anchor) == 2 then
        return anchor.line
    end

    -- Moved: look for the same text. Matching neighbors win, then distance.
    local best, best_neighbors, best_distance
    for i, text in ipairs(lines) do
        if text == anchor.text then
            local line = i - 1
            local count = neighbors(lines, line, anchor)
            local distance = math.abs(line - anchor.line)
            if
                best == nil
                or count > best_neighbors
                or (count == best_neighbors and distance < best_distance)
            then
                best, best_neighbors, best_distance = line, count, distance
            end
        end
    end
    return best
end

return M
