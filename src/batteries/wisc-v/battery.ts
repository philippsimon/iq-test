import type { BatteryDefinition } from '../../core/types'

/**
 * Children's battery whose structure is modeled on the WISC-V (ADR-0004).
 * Items are original; no WISC-V content, norms or names of items are used.
 */
const battery: BatteryDefinition = {
  id: 'wisc-v',
  ageRange: [6, 16],
  indexAreas: ['VCI', 'VSI', 'FRI', 'WMI', 'PSI'],
  order: 1,
}

export default battery
