import type { Key } from 'ink';
import {
    useRef,
    useState
} from 'react';

import { useCursorBlink } from './cursor-blink';
import {
    applyTextCursorInput,
    renderTextWithCursor,
    type TextCursorState
} from './text-cursor';

// The Ink-bound half of text-cursor: kept apart so plain utilities there
// (graphemes, boundaries) stay importable without pulling Ink into modules
// the widget registry loads eagerly.

export function useTextCursor(initialText: string) {
    const [state, setState] = useState<TextCursorState>({ text: initialText, cursor: initialText.length });
    const latestState = useRef(state);
    const cursorVisible = useCursorBlink();

    return {
        text: state.text,
        display: renderTextWithCursor(state, cursorVisible),
        getText: (): string => latestState.current.text,
        // Returns whether the key was consumed, so callers can fall through
        // to their own bindings
        handleInput: (input: string, key: Key): boolean => {
            const nextState = applyTextCursorInput(latestState.current, input, key);
            if (nextState === null) {
                return false;
            }
            // Publish edits immediately so another key or Save sees them
            // even before React renders the updated text.
            latestState.current = nextState;
            setState(nextState);
            return true;
        }
    };
}
