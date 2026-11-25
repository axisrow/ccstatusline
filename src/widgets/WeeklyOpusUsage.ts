import type { HideableState } from '../types/Widget';

import { USAGE_ZERO_HIDEABLE_STATE } from './shared/usage-display';
import { UsagePercentWidget } from './shared/usage-percent-widget';

export class WeeklyOpusUsageWidget extends UsagePercentWidget {
    constructor() {
        super('weekly-opus');
    }

    override getHideableStates(): HideableState[] {
        return [...super.getHideableStates(), USAGE_ZERO_HIDEABLE_STATE];
    }
}
