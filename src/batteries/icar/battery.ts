import type { BatteryDefinition } from '../../core/types'

/**
 * Battery following the four open ICAR item types (ADR-0004 option C, ADR-0009).
 * Items are original; official ICAR items are not reproduced.
 */
const battery: BatteryDefinition = {
  id: 'icar',
  ageRange: [16, 99],
  indexAreas: ['MR', 'LN', 'VR', 'R3D'],
  order: 2,
}

export default battery
