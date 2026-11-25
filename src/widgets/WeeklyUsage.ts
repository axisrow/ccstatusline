import type { HideableState } from '../types/Widget';

import { USAGE_ZERO_HIDEABLE_STATE } from './shared/usage-display';
import { UsagePercentWidget } from './shared/usage-percent-widget';

export class WeeklyUsageWidget extends UsagePercentWidget {
    constructor() {
        super('weekly');
    }

    override getHideableStates(): HideableState[] {
        return [...super.getHideableStates(), USAGE_ZERO_HIDEABLE_STATE];
    }
}
