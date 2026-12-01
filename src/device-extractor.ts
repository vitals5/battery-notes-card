import type {
  HomeAssistant,
  BatteryNotesCardConfig,
  BatteryDeviceItem,
  HassEntity,
  HomeAssistantRegistries,
  BatteryStateLevel,
} from './types.ts';

export const GENERIC_NAMES = new Set([
  'batterie fast leer',
  'batterie-typ',
  'batterie - typ',
  'batterietyp',
  'letzter batteriewechsel',
  'batterie zuletzt ersetzt',
  'batterie ersetzt',
  'batterie+',
  'batterie',
  'batterie plus',
  'batterie-plus',
  'battery low',
  'battery type',
  'battery last replaced',
  'battery replaced',
  'battery+',
  'battery',
  'battery plus',
  'battery-plus',
  'battery status',
  'batteriestatus',
  'batterie status',
  'batteri lav',
  'batteri-type',
  'batteri type',
  'batteritype',
  'batteri',
  'batteriniveau',
  'batteristand',
  'batteri udskiftet',
  'sidst udskiftet',
  'batterij bijna leeg',
  'batterij-type',
  'batterij type',
  'batterijtype',
  'batterij',
  'batterijniveau',
  'batterijstand',
  'batterij vervangen',
  'laatst vervangen',
]);

export function parseBatteryLevel(val: unknown): number | null {
  if (val === null || val === undefined || typeof val === 'boolean') {
    return null;
  }
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : null;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return null;
    if (!/^-?\d+(?:\.\d+)?\s*%?$/.test(trimmed)) {
      return null;
    }
    const parsed = parseFloat(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

/**
 * Reads a battery state word (low / medium / high) as reported by devices that have no
 * battery percentage, e.g. many Tuya temperature/humidity sensors in Zigbee2MQTT or ZHA.
 * Returns null for anything else (numbers, on/off, unknown, unavailable).
 */
export function parseBatteryState(val: unknown): BatteryStateLevel | null {
  if (typeof val !== 'string') return null;
  const v = val.trim().toLowerCase();
  if (v === 'low' || v === 'empty') return 'low';
  if (v === 'medium' || v === 'middle' || v === 'mid') return 'medium';
  if (v === 'high' || v === 'full') return 'high';
  return null;
}

/**
 * Representative level used for sorting and the battery bar when only a battery state is known.
 */
export function batteryStateToLevel(state: BatteryStateLevel | null | undefined): number | null {
  if (state === 'low') return 10;
  if (state === 'medium') return 50;
  if (state === 'high') return 90;
  return null;
}

/**
 * True for an entity that reports a battery state word, e.g. sensor.th1_battery_state.
 */
export function isBatteryStateEntity(entityId: string, st?: HassEntity, reg?: any): boolean {
  if (!entityId.startsWith('sensor.')) return false;
  if (reg?.platform === 'battery_notes') return false;
  const objectId = entityId.split('.')[1] || '';
  if (/(?:^|_)battery_state(?:_\d+)?$/i.test(objectId)) return true;
  if (typeof reg?.translation_key === 'string' && /battery_state/i.test(reg.translation_key)) return true;
  const options = st?.attributes?.options;
  if (
    Array.isArray(options) &&
    /battery|batterie|batteri|batterij/i.test(objectId) &&
    options.some((o: unknown) => parseBatteryState(o) !== null)
  ) {
    return true;
  }
  return false;
}

export function getBatteryNotesGroupKey(reg?: any): string | undefined {
  if (!reg) return undefined;
  if (reg.platform && reg.platform !== 'battery_notes') return undefined;
  if (typeof reg.config_subentry_id === 'string' && reg.config_subentry_id.trim()) {
    return `subentry:${reg.config_subentry_id.trim()}`;
  }
  if (typeof reg.unique_id === 'string' && reg.unique_id.trim()) {
    const rawUid = reg.unique_id.trim();
    const stripped = rawUid.replace(
      /(?:_battery_type|_battery_plus|_battery_last_replaced|_battery_plus_low|_battery_low|_battery_replaced_button|_battery_replaced)$/i,
      ''
    );
    if (stripped && stripped !== rawUid) {
      return `uid:${stripped}`;
    }
  }
  return undefined;
}

export function areBaseNamesRelated(a: string, b: string): boolean {
  if (!a || !b) return false;
  const la = a.toLowerCase();
  const lb = b.toLowerCase();
  if (la === lb) return true;
  return (
    la.startsWith(`${lb}_`) ||
    la.startsWith(`${lb}-`) ||
    la.endsWith(`_${lb}`) ||
    la.endsWith(`-${lb}`) ||
    lb.startsWith(`${la}_`) ||
    lb.startsWith(`${la}-`) ||
    lb.endsWith(`_${la}`) ||
    lb.endsWith(`-${la}`)
  );
}

export function isGenericName(name: string | null | undefined): boolean {
  if (!name) return true;
  const n = name.toLowerCase().trim();
  if (GENERIC_NAMES.has(n)) return true;
  if (
    /^(?:battery|batterie|batteri|batterij)[_\-\s]*(?:type|typ|low|lav|bijna[_\-\s]*leeg|fast[_\-\s]*leer|replaced|ersetzt|udskiftet|vervangen|last[_\-\s]*replaced|plus|\+|status)*(?:[_\-\s]*\d+)?$/i.test(
      n
    )
  ) {
    return true;
  }
  return false;
}

const CLEAN_DEVICE_SUFFIX_CORE =
  '(?:Battery[\\s_-]*Type|Batterie[\\s_-]*Typ|Batterietyp|Batteritype|Batteri[\\s_-]*Type|Batterijtype|Batterij[\\s_-]*Type|Battery[\\s_-]*Plus|Batterie[\\s_-]*Plus|Batteri[\\s_-]*Plus|Batterij[\\s_-]*Plus|Battery\\+|Batterie\\+|Batteri\\+|Batterij\\+|Batteriestand|Battery[\\s_-]*Level|Batteriniveau|Batterijniveau|Last[\\s_-]*Replaced|Letzter[\\s_-]*Batteriewechsel|Zuletzt[\\s_-]*gewechselt|Sidst[\\s_-]*udskiftet|Laatst[\\s_-]*vervangen|Battery[\\s_-]*Replaced|Batterie[\\s_-]*ersetzt|Batterie[\\s_-]*ersetzen|Batteri[\\s_-]*udskiftet|Batterij[\\s_-]*vervangen|Battery[\\s_-]*Low|Batterie[\\s_-]*fast[\\s_-]*leer|Batteri[\\s_-]*lav|Batterij[\\s_-]*bijna[\\s_-]*leeg|Batterie[\\s_-]*schwach|Battery[\\s_-]*Status|Batteriestatus|Batterie[\\s_-]*Status|Batteri|Battery|Batterie|Batterij)';

const CLEAN_DEVICE_REGEX_DELIM = new RegExp(
  `\\s*(?:[-–—:]|\\()\\s*${CLEAN_DEVICE_SUFFIX_CORE}(?:[\\s_-]+\\d+)?\\s*\\)?$`,
  'i'
);

const CLEAN_DEVICE_REGEX_SPACE = new RegExp(
  `(?:\\s+|_+)${CLEAN_DEVICE_SUFFIX_CORE}(?:[\\s_-]+\\d+)?$`,
  'i'
);

export function cleanDeviceName(name: string | null | undefined): string {
  if (!name) return '';
  let current = name.trim();
  while (current) {
    const next = current
      .replace(CLEAN_DEVICE_REGEX_DELIM, '')
      .replace(CLEAN_DEVICE_REGEX_SPACE, '')
      .replace(/[\s\-_:–—()]+$/g, '')
      .trim();
    if (next === current) {
      break;
    }
    current = next;
  }
  return current;
}

/**
 * Cleans trailing entity-specific role nouns from friendly names of sibling entities
 * (e.g. "Rauchmelder Flur Rauchalarm" -> "Rauchmelder Flur")
 */
export function cleanSiblingDeviceName(name: string | null | undefined): string {
  if (!name) return '';
  let cleaned = cleanDeviceName(name);
  if (!cleaned) return '';

  const rolePattern = /(?:\s+|-)(?:Rauchalarm|Rauch|Sabotagekontakt|Sabotage|Status|State|Alarm|Detection)$/i;
  while (rolePattern.test(cleaned)) {
    const next = cleaned.replace(rolePattern, '').trim();
    if (next.length >= 3 && !isGenericName(next)) {
      cleaned = next;
    } else {
      break;
    }
  }

  return cleaned;
}

/**
 * Converts technical object IDs (e.g. smoke_alarm_sbs50148a0d90_00000001) into clean, human-readable names
 * (e.g. "Smoke Alarm 1")
 */
export function formatTechnicalDeviceName(baseName: string): string {
  if (!baseName) return '';
  // 1. Normalize zero-padded numbers e.g. _00000001 -> _1
  let cleaned = baseName.replace(/([_-])0+([1-9]\d*)\b/g, '$1$2');
  // 2. Strip hardware MAC/serial tokens e.g. sbs50148a0d90 or hex hashes
  cleaned = cleaned.replace(/([_-])(?:sbs\d+[a-f0-9]+|[a-f0-9]*[a-f][a-f0-9]{5,})/gi, '');
  cleaned = cleaned.replace(/^_+|_+$/g, '').replace(/_+/g, ' ');
  return cleaned.replace(/\b\w/g, l => l.toUpperCase()).trim() || baseName;
}

export function getBaseName(entityId: string): string {
  const objectId = entityId.includes('.') ? entityId.split('.')[1] : entityId;
  return objectId
    .replace(
      /(?:_|-)(?:battery_last_replaced|letzter_batteriewechsel|batterie_zuletzt_ersetzt|sidst_udskiftet|laatst_vervangen)((?:_\d+)?)$/i,
      '$1'
    )
    .replace(
      /(?:_|-)(?:battery_type|batterie_typ|batterie-typ|batterietyp|batterie_art|batteritype|batterijtype|batteri_type|batterij_type)((?:_\d+)?)$/i,
      '$1'
    )
    .replace(
      /(?:_|-)(?:battery_plus_low|battery_low|batterie_fast_leer|batterie_schwach|niedriger_batteriestand|batteri_lav|batterij_bijna_leeg)((?:_\d+)?)$/i,
      '$1'
    )
    .replace(
      /(?:_|-)(?:battery_replaced|batterie_ersetzt|batterie_ersetzen|batteri_udskiftet|batterij_vervangen)((?:_\d+)?)$/i,
      '$1'
    )
    .replace(
      /(?:_|-)(?:battery_plus|batterie_plus|battery\+|batterie\+|batteri_plus|batterij_plus)((?:_\d+)?)$/i,
      '$1'
    )
    .replace(
      /(?:_|-)(?:battery_percentage|battery_percent|battery_level|batteriestand|batterie_stand|batteriniveau|batterijniveau|battery|batterie|batteri|batterij)((?:_\d+)?)$/i,
      '$1'
    )
    .replace(/(?:_|-)(?:battery|batterie|batteri|batterij)((?:_\d+)?)$/i, '$1');
}

export function isTypeSensor(e: HassEntity, reg?: any): boolean {
  if (!e.entity_id.startsWith('sensor.')) return false;
  if (reg?.platform && reg.platform !== 'battery_notes') return false;
  if (isPlusSensor(e, reg) || isReplacedSensor(e, reg)) return false;
  if (reg?.translation_key === 'battery_type') return true;
  const id = e.entity_id.toLowerCase();
  return (
    /(?:_|-)(?:battery_type|batterie_typ|batterie-typ|batterie_art|batterietyp|batteritype|batterijtype|batteri_type|batterij_type)(?:_\d+)?$/i.test(
      id
    ) ||
    /^sensor\.(?:battery|batterie|batteri|batterij)(?:[_\-])?typ(?:e)?(?:_\d+)?$/i.test(id) ||
    (e.attributes.battery_type !== undefined &&
      !e.attributes.device_class &&
      (!reg?.platform || reg.platform === 'battery_notes'))
  );
}

export function isPlusSensor(e: HassEntity, reg?: any): boolean {
  if (!e.entity_id.startsWith('sensor.')) return false;
  if (reg?.platform && reg.platform !== 'battery_notes') return false;
  if (reg?.translation_key === 'battery_plus') return true;
  const id = e.entity_id.toLowerCase();
  return (
    /(?:_|-)(?:battery_plus|batterie_plus|batteri_plus|batterij_plus)(?:_\d+)?$/i.test(id) ||
    /(?:battery|batterie|batteri|batterij)\+(?:_\d+)?$/i.test(id) ||
    /^sensor\.(?:battery|batterie|batteri|batterij)_plus(?:_\d+)?$/i.test(id)
  );
}

export function isReplacedSensor(e: HassEntity, reg?: any): boolean {
  if (!e.entity_id.startsWith('sensor.')) return false;
  if (reg?.platform && reg.platform !== 'battery_notes') return false;
  if (reg?.translation_key === 'battery_last_replaced') return true;
  const id = e.entity_id.toLowerCase();
  return /(?:_|-)(?:battery_last_replaced|letzter_batteriewechsel|batterie_zuletzt_ersetzt|sidst_udskiftet|laatst_vervangen)(?:_\d+)?$/i.test(
    id
  );
}

export function isLowSensor(e: HassEntity, reg?: any): boolean {
  if (!e.entity_id.startsWith('binary_sensor.')) return false;
  if (reg?.platform && reg.platform !== 'battery_notes') return false;
  if (reg?.translation_key === 'battery_low' || reg?.translation_key === 'battery_plus_low') return true;
  if (reg?.platform === 'battery_notes') return true;
  const id = e.entity_id.toLowerCase();
  return /(?:_|-)(?:battery_low|battery_plus_low|batterie_fast_leer|batterie_schwach|niedriger_batteriestand|batteri_lav|batterij_bijna_leeg)(?:_\d+)?$/i.test(
    id
  );
}

export function isButtonEntity(e: HassEntity, reg?: any): boolean {
  if (!e.entity_id.startsWith('button.')) return false;
  if (reg?.platform && reg.platform !== 'battery_notes') return false;
  if (reg?.translation_key === 'battery_replaced') return true;
  const id = e.entity_id.toLowerCase();
  return /(?:_|-)(?:battery_replaced|batterie_ersetzt|batterie_ersetzen|batteri_udskiftet|batterij_vervangen)(?:_\d+)?$/i.test(
    id
  );
}

interface DeviceGroup {
  id: string;
  bnKey?: string;
  deviceId?: string;
  baseName: string;
  entities: HassEntity[];
}

export function extractBatteryDevices(
  hass: HomeAssistant,
  config: BatteryNotesCardConfig,
  registries?: HomeAssistantRegistries
): BatteryDeviceItem[] {
  if (!hass || !hass.states) return [];

  const states = hass.states;
  let groups: DeviceGroup[] = [];
  const bnKeyMap = new Map<string, DeviceGroup>();
  const baseNameMap = new Map<string, DeviceGroup>();
  const sourceEntityMap = new Map<string, DeviceGroup>();
  const deviceGroupsMap = new Map<string, DeviceGroup[]>();

  const getEntityReg = (entityId: string) =>
    registries?.entities?.get(entityId) || hass.entities?.[entityId];

  const getDeviceReg = (deviceId: string | undefined) =>
    deviceId ? registries?.devices?.get(deviceId) || hass.devices?.[deviceId] : undefined;

  const getSourceEntityId = (entity: HassEntity, reg?: any): string | undefined => {
    const rawSrc = entity.attributes?.source_entity_id;
    if (typeof rawSrc === 'string' && rawSrc.trim()) {
      return rawSrc.trim();
    }
    const optId = reg?.options?.battery_notes?.entity_id;
    if (typeof optId === 'string' && optId.includes('.')) {
      return optId;
    }
    return undefined;
  };

  const resolveDeviceIdFromEntity = (entity: HassEntity, reg?: any): string | undefined => {
    if (typeof reg?.device_id === 'string' && reg.device_id.trim()) {
      return reg.device_id.trim();
    }
    if (typeof entity.attributes?.device_id === 'string' && entity.attributes.device_id.trim()) {
      return entity.attributes.device_id.trim();
    }
    const rawSrc =
      typeof entity.attributes?.source_entity_id === 'string'
        ? entity.attributes.source_entity_id.trim()
        : '';
    if (rawSrc) {
      const srcReg = getEntityReg(rawSrc);
      if (srcReg?.device_id) return srcReg.device_id;
      const srcAttrDev = states[rawSrc]?.attributes?.device_id;
      if (typeof srcAttrDev === 'string' && srcAttrDev.trim()) {
        return srcAttrDev.trim();
      }
    }
    const optId = reg?.options?.battery_notes?.entity_id;
    if (typeof optId === 'string' && optId.includes('.')) {
      const optReg = getEntityReg(optId);
      if (optReg?.device_id) return optReg.device_id;
    }
    return undefined;
  };

  const getEntityAreaOverride = (
    reg: any,
    sourceEntityId: string | undefined,
    deviceId: string | undefined
  ): string | undefined => {
    const devAreaId = getDeviceReg(deviceId)?.area_id || undefined;
    const directArea =
      reg?.area_id || (sourceEntityId ? getEntityReg(sourceEntityId)?.area_id : undefined);
    return directArea && directArea !== devAreaId ? directArea : undefined;
  };

  const registerGroup = (g: DeviceGroup) => {
    if (g.bnKey && !bnKeyMap.has(g.bnKey)) {
      bnKeyMap.set(g.bnKey, g);
    }
    if (g.deviceId) {
      if (!deviceGroupsMap.has(g.deviceId)) {
        deviceGroupsMap.set(g.deviceId, []);
      }
      const list = deviceGroupsMap.get(g.deviceId)!;
      if (!list.includes(g)) {
        list.push(g);
      }
    }
    if (g.baseName && !isGenericName(g.baseName) && !baseNameMap.has(g.baseName)) {
      baseNameMap.set(g.baseName, g);
    }
    for (const e of g.entities) {
      const src = getSourceEntityId(e, getEntityReg(e.entity_id));
      if (src) {
        if (!sourceEntityMap.has(src)) {
          sourceEntityMap.set(src, g);
        }
        const srcBase = getBaseName(src);
        if (srcBase && !isGenericName(srcBase) && !baseNameMap.has(srcBase)) {
          baseNameMap.set(srcBase, g);
        }
      }
    }
  };

  const getGroupSourceEntityId = (g: DeviceGroup): string | undefined => {
    for (const e of g.entities) {
      const src = getSourceEntityId(e, getEntityReg(e.entity_id));
      if (src) return src;
    }
    return undefined;
  };

  const hasBnKeyConflict = (g: DeviceGroup, bnKey: string | undefined): boolean =>
    Boolean(g.bnKey && bnKey && g.bnKey !== bnKey);

  const canMergeAnchorIntoGroup = (
    g: DeviceGroup,
    entity: HassEntity,
    reg: any,
    bnKey: string | undefined,
    sourceEntityId: string | undefined
  ): boolean => {
    if (hasBnKeyConflict(g, bnKey)) return false;
    if (sourceEntityId) {
      const conflictingSrc = g.entities.some(e => {
        const eSrc = getSourceEntityId(e, getEntityReg(e.entity_id));
        return eSrc && eSrc !== sourceEntityId;
      });
      if (conflictingSrc) return false;
    }
    const thisIsPlus = isPlusSensor(entity, reg);
    const thisIsType = isTypeSensor(entity, reg);
    const gHasPlus = g.entities.some(e => isPlusSensor(e, getEntityReg(e.entity_id)));
    const gHasType = g.entities.some(e => isTypeSensor(e, getEntityReg(e.entity_id)));
    if (thisIsPlus && gHasPlus) return false;
    if (thisIsType && gHasType) return false;
    return true;
  };

  const resolveBaseNameForEntity = (
    entityId: string,
    entity: HassEntity,
    sourceEntityId: string | undefined
  ): string => {
    const attrs = entity.attributes || {};
    let rawBase = getBaseName(entityId);
    if (sourceEntityId && (isGenericName(rawBase) || !rawBase)) {
      rawBase = getBaseName(sourceEntityId);
    }
    if (attrs.device_name && (isGenericName(rawBase) || !rawBase)) {
      rawBase = getBaseName(attrs.device_name);
    }
    return rawBase;
  };

  const findUniqueAreaMatch = (
    candidates: DeviceGroup[],
    targetArea: string | undefined,
    deviceId: string | undefined
  ): DeviceGroup | undefined => {
    if (!targetArea) return undefined;
    const matches = candidates.filter(g =>
      g.entities.some(e => {
        const er = getEntityReg(e.entity_id);
        const eSrc = getSourceEntityId(e, er);
        return getEntityAreaOverride(er, eSrc, g.deviceId || deviceId) === targetArea;
      })
    );
    return matches.length === 1 ? matches[0] : undefined;
  };

  // Classify all entities into Anchors (plusSensor, typeSensor, sourceEntityId) and Helpers (button, binary_sensor, last_replaced)
  const anchorEntities: { entityId: string; entity: HassEntity; reg: any }[] = [];
  const helperEntities: { entityId: string; entity: HassEntity; reg: any }[] = [];

  for (const [entityId, entity] of Object.entries(states)) {
    const attrs = entity.attributes || {};
    const reg = getEntityReg(entityId);

    const isBattery =
      reg?.platform === 'battery_notes' ||
      isTypeSensor(entity, reg) ||
      isPlusSensor(entity, reg) ||
      isReplacedSensor(entity, reg) ||
      isLowSensor(entity, reg) ||
      isButtonEntity(entity, reg) ||
      attrs.battery_type !== undefined ||
      attrs.battery_type_and_quantity !== undefined;

    if (!isBattery) {
      continue;
    }

    const isHelper =
      isButtonEntity(entity, reg) ||
      isLowSensor(entity, reg) ||
      isReplacedSensor(entity, reg);

    if (isHelper) {
      helperEntities.push({ entityId, entity, reg });
    } else {
      anchorEntities.push({ entityId, entity, reg });
    }
  }

  // PASS 1: Group all Primary / Anchor entities
  for (const { entityId, entity, reg } of anchorEntities) {
    const bnKey = getBatteryNotesGroupKey(reg);
    const deviceId = resolveDeviceIdFromEntity(entity, reg);
    const sourceEntityId = getSourceEntityId(entity, reg);
    const baseName = resolveBaseNameForEntity(entityId, entity, sourceEntityId);
    const srcBase = sourceEntityId ? getBaseName(sourceEntityId) : '';
    const entityArea = getEntityAreaOverride(reg, sourceEntityId, deviceId);

    let group: DeviceGroup | null = null;

    if (bnKey && bnKeyMap.has(bnKey)) {
      group = bnKeyMap.get(bnKey)!;
    } else if (sourceEntityId && sourceEntityMap.has(sourceEntityId)) {
      const candidate = sourceEntityMap.get(sourceEntityId)!;
      if (canMergeAnchorIntoGroup(candidate, entity, reg, bnKey, sourceEntityId)) {
        group = candidate;
      }
    } else if (baseName && !isGenericName(baseName) && baseNameMap.has(baseName)) {
      const candidate = baseNameMap.get(baseName)!;
      if (canMergeAnchorIntoGroup(candidate, entity, reg, bnKey, sourceEntityId)) {
        group = candidate;
      }
    }

    if (!group && srcBase && !isGenericName(srcBase) && baseNameMap.has(srcBase)) {
      const candidate = baseNameMap.get(srcBase)!;
      if (canMergeAnchorIntoGroup(candidate, entity, reg, bnKey, sourceEntityId)) {
        group = candidate;
      }
    }

    if (!group && deviceId && deviceGroupsMap.has(deviceId)) {
      const existingList = deviceGroupsMap.get(deviceId)!;
      const compatible = existingList.filter(g =>
        canMergeAnchorIntoGroup(g, entity, reg, bnKey, sourceEntityId)
      );

      if (compatible.length > 0) {
        const genericGroup = compatible.find(g => isGenericName(g.baseName));
        if (genericGroup) {
          group = genericGroup;
          if (baseName && !isGenericName(baseName)) {
            genericGroup.baseName = baseName;
            baseNameMap.set(baseName, genericGroup);
          }
        } else if (existingList.length === 1 && compatible.includes(existingList[0])) {
          const g0 = existingList[0];
          const g0HasPlus = g0.entities.some(e => isPlusSensor(e, getEntityReg(e.entity_id)));
          const g0HasType = g0.entities.some(e => isTypeSensor(e, getEntityReg(e.entity_id)));
          const thisIsPlus = isPlusSensor(entity, reg);
          const thisIsType = isTypeSensor(entity, reg);

          if (
            (g0HasPlus && thisIsType && !g0HasType) ||
            (g0HasType && thisIsPlus && !g0HasPlus) ||
            isGenericName(baseName) ||
            isGenericName(g0.baseName) ||
            areBaseNamesRelated(baseName, g0.baseName) ||
            (srcBase && !isGenericName(srcBase) && areBaseNamesRelated(srcBase, g0.baseName))
          ) {
            group = g0;
          }
        } else {
          const baseMatch = compatible.find(
            g =>
              (baseName && !isGenericName(baseName) && areBaseNamesRelated(baseName, g.baseName)) ||
              (srcBase && !isGenericName(srcBase) && areBaseNamesRelated(srcBase, g.baseName))
          );
          if (baseMatch) {
            group = baseMatch;
          } else {
            const areaMatch = findUniqueAreaMatch(compatible, entityArea, deviceId);
            if (areaMatch) {
              group = areaMatch;
            }
          }
        }
      }
    }

    if (!group) {
      const effectiveBase =
        !isGenericName(baseName)
          ? baseName
          : srcBase && !isGenericName(srcBase)
          ? srcBase
          : baseName;

      const groupId = bnKey
        ? `bn_${bnKey}`
        : deviceId && effectiveBase && !isGenericName(effectiveBase)
        ? `dev_${deviceId}_${effectiveBase}`
        : deviceId
        ? `dev_${deviceId}`
        : `base_${effectiveBase}`;

      group = {
        id: groupId,
        bnKey,
        deviceId,
        baseName: effectiveBase,
        entities: [],
      };
      groups.push(group);
    } else {
      if (bnKey && !group.bnKey) {
        group.bnKey = bnKey;
      }
      if (deviceId && !group.deviceId) {
        group.deviceId = deviceId;
      }
    }

    group.entities.push(entity);
    if (baseName && !isGenericName(baseName) && !baseNameMap.has(baseName)) {
      baseNameMap.set(baseName, group);
    }
    if (srcBase && !isGenericName(srcBase) && !baseNameMap.has(srcBase)) {
      baseNameMap.set(srcBase, group);
    }
    registerGroup(group);
  }

  // PASS 2: Attach Helper Entities (Button, Low Sensor, Last Replaced Sensor)
  for (const { entityId, entity, reg } of helperEntities) {
    const bnKey = getBatteryNotesGroupKey(reg);
    const deviceId = resolveDeviceIdFromEntity(entity, reg);
    const sourceEntityId = getSourceEntityId(entity, reg);
    const baseName = resolveBaseNameForEntity(entityId, entity, sourceEntityId);
    const entityArea = getEntityAreaOverride(reg, sourceEntityId, deviceId);

    let group: DeviceGroup | null = null;

    if (bnKey && bnKeyMap.has(bnKey)) {
      group = bnKeyMap.get(bnKey)!;
    } else if (sourceEntityId && sourceEntityMap.has(sourceEntityId)) {
      const candidate = sourceEntityMap.get(sourceEntityId)!;
      if (!hasBnKeyConflict(candidate, bnKey)) {
        group = candidate;
      }
    } else if (baseName && !isGenericName(baseName) && baseNameMap.has(baseName)) {
      const candidate = baseNameMap.get(baseName)!;
      if (!hasBnKeyConflict(candidate, bnKey)) {
        group = candidate;
      }
    }

    if (!group && deviceId && deviceGroupsMap.has(deviceId)) {
      const compatible = deviceGroupsMap.get(deviceId)!.filter(g => !hasBnKeyConflict(g, bnKey));
      if (compatible.length === 1) {
        group = compatible[0];
      } else if (compatible.length > 1) {
        const match = compatible.find(
          g => baseName && !isGenericName(baseName) && areBaseNamesRelated(baseName, g.baseName)
        );
        group = match || findUniqueAreaMatch(compatible, entityArea, deviceId) || compatible[0];
      }
    }

    if (!group && baseName && !isGenericName(baseName)) {
      const match = groups.find(
        g =>
          !hasBnKeyConflict(g, bnKey) &&
          g.baseName &&
          !isGenericName(g.baseName) &&
          areBaseNamesRelated(baseName, g.baseName)
      );
      if (match) {
        group = match;
      }
    }

    if (!group) {
      const groupId = bnKey
        ? `bn_${bnKey}`
        : deviceId && baseName && !isGenericName(baseName)
        ? `dev_${deviceId}_${baseName}`
        : deviceId
        ? `dev_${deviceId}`
        : `base_${baseName}`;

      group = {
        id: groupId,
        bnKey,
        deviceId,
        baseName,
        entities: [],
      };
      groups.push(group);
    } else {
      if (bnKey && !group.bnKey) {
        group.bnKey = bnKey;
      }
      if (deviceId && !group.deviceId) {
        group.deviceId = deviceId;
      }
    }

    group.entities.push(entity);
    if (sourceEntityId && !sourceEntityMap.has(sourceEntityId)) {
      sourceEntityMap.set(sourceEntityId, group);
    }
    registerGroup(group);
  }

  // POST-PROCESSING MERGE:
  // Unify complementary (plusSensor-only + typeSensor-only) groups on the same device or across related names/sources
  const mergeGroupPair = (g1: DeviceGroup, g2: DeviceGroup) => {
    g1.entities.push(...g2.entities);
    if (!g1.bnKey && g2.bnKey) {
      g1.bnKey = g2.bnKey;
    }
    if (!g1.deviceId && g2.deviceId) {
      g1.deviceId = g2.deviceId;
    }
    if (isGenericName(g1.baseName) && !isGenericName(g2.baseName)) {
      g1.baseName = g2.baseName;
    }
    groups = groups.filter(g => g !== g2);
  };

  const areGroupsComplementary = (g1: DeviceGroup, g2: DeviceGroup): boolean => {
    const g1Plus = g1.entities.some(e => isPlusSensor(e, getEntityReg(e.entity_id)));
    const g1Type = g1.entities.some(e => isTypeSensor(e, getEntityReg(e.entity_id)));
    const g2Plus = g2.entities.some(e => isPlusSensor(e, getEntityReg(e.entity_id)));
    const g2Type = g2.entities.some(e => isTypeSensor(e, getEntityReg(e.entity_id)));
    return (g1Plus && !g1Type && g2Type && !g2Plus) || (g1Type && !g1Plus && g2Plus && !g2Type);
  };

  for (const [, devGroups] of deviceGroupsMap.entries()) {
    if (devGroups.length <= 1) continue;

    for (let i = 0; i < devGroups.length; i++) {
      const g1 = devGroups[i];
      if (!groups.includes(g1)) continue;

      for (let j = i + 1; j < devGroups.length; j++) {
        const g2 = devGroups[j];
        if (!groups.includes(g2)) continue;
        if (!areGroupsComplementary(g1, g2)) continue;
        if (g1.bnKey && g2.bnKey && g1.bnKey !== g2.bnKey) continue;

        const g1Src = getGroupSourceEntityId(g1);
        const g2Src = getGroupSourceEntityId(g2);
        const sameSource = !g1Src || !g2Src || g1Src === g2Src;
        if (!sameSource) continue;

        const g1SrcBase = g1Src ? getBaseName(g1Src) : '';
        const g2SrcBase = g2Src ? getBaseName(g2Src) : '';

        const g1Area = g1.entities
          .map(e => getEntityAreaOverride(getEntityReg(e.entity_id), getSourceEntityId(e, getEntityReg(e.entity_id)), g1.deviceId))
          .find(Boolean);
        const g2Area = g2.entities
          .map(e => getEntityAreaOverride(getEntityReg(e.entity_id), getSourceEntityId(e, getEntityReg(e.entity_id)), g2.deviceId))
          .find(Boolean);

        const compatibleBase =
          isGenericName(g1.baseName) ||
          isGenericName(g2.baseName) ||
          areBaseNamesRelated(g1.baseName, g2.baseName) ||
          (g1SrcBase && !isGenericName(g1SrcBase) && areBaseNamesRelated(g1SrcBase, g2.baseName)) ||
          (g2SrcBase && !isGenericName(g2SrcBase) && areBaseNamesRelated(g2SrcBase, g1.baseName)) ||
          Boolean(g1Area && g2Area && g1Area === g2Area);

        if (compatibleBase || devGroups.length === 2) {
          mergeGroupPair(g1, g2);
          devGroups.splice(j, 1);
          j--;
        }
      }
    }
  }

  // Fallback cross-group merge when deviceId was missing on one side (e.g., allow_source_device_fallback=False without registries)
  for (let i = 0; i < groups.length; i++) {
    const g1 = groups[i];
    for (let j = i + 1; j < groups.length; j++) {
      const g2 = groups[j];
      if (!areGroupsComplementary(g1, g2)) continue;
      if (g1.bnKey && g2.bnKey && g1.bnKey !== g2.bnKey) continue;
      if (g1.deviceId && g2.deviceId && g1.deviceId !== g2.deviceId) continue;

      const g1Src = getGroupSourceEntityId(g1);
      const g2Src = getGroupSourceEntityId(g2);
      if (g1Src && g2Src && g1Src !== g2Src) continue;

      const g1SrcBase = g1Src ? getBaseName(g1Src) : '';
      const g2SrcBase = g2Src ? getBaseName(g2Src) : '';

      const matchesSourceOrName =
        (g1SrcBase && !isGenericName(g1SrcBase) && areBaseNamesRelated(g1SrcBase, g2.baseName)) ||
        (g2SrcBase && !isGenericName(g2SrcBase) && areBaseNamesRelated(g2SrcBase, g1.baseName)) ||
        (!isGenericName(g1.baseName) && !isGenericName(g2.baseName) && g1.baseName === g2.baseName);

      if (matchesSourceOrName) {
        mergeGroupPair(g1, g2);
        j--;
      }
    }
  }

  const result: BatteryDeviceItem[] = [];
  const excludeSet = new Set(config.exclude_entities || []);

  let groupsToProcess = groups;
  if (config.entities && config.entities.length > 0) {
    const allowedBases = new Set(config.entities.map(id => getBaseName(id)));
    const allowedEntities = new Set(config.entities);
    groupsToProcess = groupsToProcess.filter(
      g =>
        allowedBases.has(g.baseName) ||
        (g.deviceId && allowedEntities.has(g.deviceId)) ||
        g.entities.some(e => allowedEntities.has(e.entity_id))
    );
  }

  interface QualifiedGroup {
    group: DeviceGroup;
    entities: HassEntity[];
    deviceId?: string;
    baseName: string;
    baseWithoutSub: string;
    srcBase: string;
    typeSensor?: HassEntity;
    plusSensor?: HassEntity;
    replacedSensor?: HassEntity;
    lowSensor?: HassEntity;
    buttonEntity?: HassEntity;
    allAttrs: Record<string, any>;
    primaryEntity: HassEntity;
    hasPlusSensor: boolean;
    companionBatterySensor?: HassEntity;
    resolvedDeviceId?: string;
    devReg: any;
  }

  const isValidCandidateSensor = (st: HassEntity | undefined, allowBare: boolean): st is HassEntity => {
    if (!st) return false;
    const r = getEntityReg(st.entity_id);
    if (isTypeSensor(st, r) || isReplacedSensor(st, r)) return false;
    if (allowBare) {
      return (
        st.attributes?.device_class === 'battery' ||
        st.attributes?.unit_of_measurement === '%' ||
        parseBatteryLevel(st.attributes?.battery_level) !== null ||
        parseBatteryLevel(st.attributes?.battery) !== null
      );
    }
    return true;
  };

  const hasNumericBatteryReading = (st: HassEntity): boolean =>
    parseBatteryLevel(st.state) !== null ||
    parseBatteryLevel(st.attributes?.battery_level) !== null ||
    parseBatteryLevel(st.attributes?.battery) !== null ||
    parseBatteryLevel(st.attributes?.battery_percentage) !== null;

  const isHardwareBatterySensor = (eId: string, st: HassEntity | undefined, reg: any): boolean => {
    if (!st || !eId.startsWith('sensor.')) return false;
    if (reg?.platform === 'battery_notes') return false;
    if (isTypeSensor(st, reg) || isReplacedSensor(st, reg)) return false;
    return (
      st.attributes?.device_class === 'battery' ||
      (st.attributes?.unit_of_measurement === '%' && /(?:battery|batterie|batteri|batterij)/i.test(eId))
    );
  };

  // Pre-qualify groups before computing qualifiedDeviceGroupCounts for isMultiBatteryDevice
  const qualifiedGroups: QualifiedGroup[] = [];
  const qualifiedDeviceGroupCounts = new Map<string, number>();

  for (const group of groupsToProcess) {
    const entities = group.entities;
    const deviceId = group.deviceId;
    const baseName = group.baseName;
    const baseWithoutSub = baseName.replace(/([_-])0*[0-9a-f]{6,}\b/i, '');

    if (excludeSet.has(baseName) || (deviceId && excludeSet.has(deviceId))) {
      continue;
    }
    if (entities.some(e => excludeSet.has(e.entity_id))) {
      continue;
    }

    const typeSensor = entities.find(e => isTypeSensor(e, getEntityReg(e.entity_id)));
    const plusSensor = entities.find(e => isPlusSensor(e, getEntityReg(e.entity_id)));
    const replacedSensor = entities.find(e => isReplacedSensor(e, getEntityReg(e.entity_id)));
    const lowSensor = entities.find(e => isLowSensor(e, getEntityReg(e.entity_id)));
    const buttonEntity = entities.find(e => isButtonEntity(e, getEntityReg(e.entity_id)));

    const allAttrs: Record<string, any> = {};
    for (const e of entities) {
      if (e.attributes) {
        for (const [k, v] of Object.entries(e.attributes)) {
          if (v !== undefined && v !== null && v !== '') {
            allAttrs[k] = v;
          } else if (!(k in allAttrs)) {
            allAttrs[k] = v;
          }
        }
      }
    }
    if (!allAttrs.source_entity_id) {
      for (const e of entities) {
        const r = getEntityReg(e.entity_id);
        const optId = r?.options?.battery_notes?.entity_id;
        if (typeof optId === 'string' && optId.includes('.') && states[optId]) {
          allAttrs.source_entity_id = optId;
          break;
        }
      }
    }

    const isExplicitlyAllowed = Boolean(config.entities && config.entities.length > 0);
    const hasPlusSensor = Boolean(plusSensor);

    const primaryEntity = plusSensor || typeSensor || entities[0];
    if (!plusSensor && !typeSensor && !isExplicitlyAllowed) {
      continue;
    }

    const regPrimary = getEntityReg((primaryEntity || entities[0]).entity_id);

    const hasBatteryNotesSignature =
      hasPlusSensor ||
      Boolean(
        typeSensor &&
          (allAttrs.battery_type !== undefined ||
            allAttrs.battery_type_and_quantity !== undefined ||
            typeSensor.attributes?.battery_type !== undefined ||
            regPrimary?.platform === 'battery_notes')
      ) ||
      Boolean(allAttrs.battery_type !== undefined || allAttrs.battery_type_and_quantity !== undefined) ||
      regPrimary?.platform === 'battery_notes';

    if (!isExplicitlyAllowed && !hasBatteryNotesSignature) {
      continue;
    }

    const srcBase = allAttrs.source_entity_id ? getBaseName(allAttrs.source_entity_id) : '';
    const candidatePrefixes = [baseName];
    if (baseWithoutSub && baseWithoutSub !== baseName) {
      candidatePrefixes.push(baseWithoutSub);
    }
    if (srcBase && srcBase !== baseName && srcBase !== baseWithoutSub) {
      candidatePrefixes.push(srcBase);
    }

    let companionBatterySensor: HassEntity | undefined;
    let firstExistingCandidate: HassEntity | undefined;
    for (const prefix of candidatePrefixes) {
      if (!prefix) continue;
      const suffixed = [
        `sensor.${prefix}_battery`,
        `sensor.${prefix}_batterie`,
        `sensor.${prefix}_batteri`,
        `sensor.${prefix}_batterij`,
        `sensor.${prefix}_battery_level`,
        `sensor.${prefix}_batteriestand`,
        `sensor.${prefix}_batterie_stand`,
        `sensor.${prefix}_batteriniveau`,
        `sensor.${prefix}_batterijniveau`,
        `sensor.${prefix}_battery_percentage`,
        `sensor.${prefix}_battery_percent`,
      ];
      const numMatch = prefix.match(/^(.+)_(\d+)$/);
      if (numMatch) {
        suffixed.push(
          `sensor.${numMatch[1]}_battery_${numMatch[2]}`,
          `sensor.${numMatch[1]}_batterie_${numMatch[2]}`,
          `sensor.${numMatch[1]}_batteri_${numMatch[2]}`,
          `sensor.${numMatch[1]}_battery_level_${numMatch[2]}`
        );
      }
      for (const c of suffixed) {
        const st = states[c];
        if (isValidCandidateSensor(st, false)) {
          if (!firstExistingCandidate) firstExistingCandidate = st;
          if (hasNumericBatteryReading(st)) {
            companionBatterySensor = st;
            break;
          }
        }
      }
      if (companionBatterySensor) break;

      const bare = states[`sensor.${prefix}`];
      if (isValidCandidateSensor(bare, true)) {
        if (!firstExistingCandidate) firstExistingCandidate = bare;
        if (hasNumericBatteryReading(bare)) {
          companionBatterySensor = bare;
          break;
        }
      }
    }
    if (!companionBatterySensor && firstExistingCandidate) {
      companionBatterySensor = firstExistingCandidate;
    }

    let resolvedDeviceId = deviceId;
    if (!resolvedDeviceId) {
      for (const e of entities) {
        const entReg = getEntityReg(e.entity_id);
        if (entReg?.device_id) {
          resolvedDeviceId = entReg.device_id;
          break;
        }
      }
    }
    if (!resolvedDeviceId && allAttrs.source_entity_id) {
      const srcReg = getEntityReg(allAttrs.source_entity_id);
      if (srcReg?.device_id) {
        resolvedDeviceId = srcReg.device_id;
      }
    }
    if (!resolvedDeviceId) {
      for (const e of entities) {
        const optId = getEntityReg(e.entity_id)?.options?.battery_notes?.entity_id;
        if (typeof optId === 'string' && optId.includes('.')) {
          const optReg = getEntityReg(optId);
          if (optReg?.device_id) {
            resolvedDeviceId = optReg.device_id;
            break;
          }
        }
      }
    }
    if (!resolvedDeviceId && companionBatterySensor) {
      const compReg = getEntityReg(companionBatterySensor.entity_id);
      if (compReg?.device_id) {
        resolvedDeviceId = compReg.device_id;
      }
    }

    const devReg = getDeviceReg(resolvedDeviceId);

    qualifiedGroups.push({
      group,
      entities,
      deviceId,
      baseName,
      baseWithoutSub,
      srcBase,
      typeSensor,
      plusSensor,
      replacedSensor,
      lowSensor,
      buttonEntity,
      allAttrs,
      primaryEntity,
      hasPlusSensor,
      companionBatterySensor,
      resolvedDeviceId,
      devReg,
    });

    if (resolvedDeviceId) {
      qualifiedDeviceGroupCounts.set(
        resolvedDeviceId,
        (qualifiedDeviceGroupCounts.get(resolvedDeviceId) ?? 0) + 1
      );
    }
  }

  // 2. Build one unified BatteryDeviceItem per qualified group
  for (const q of qualifiedGroups) {
    const {
      group,
      entities,
      deviceId,
      baseName,
      baseWithoutSub,
      srcBase,
      typeSensor,
      plusSensor,
      replacedSensor,
      lowSensor,
      buttonEntity,
      allAttrs,
      primaryEntity,
      hasPlusSensor,
      companionBatterySensor,
      resolvedDeviceId,
      devReg,
    } = q;

    const isMultiBatteryDevice = Boolean(
      resolvedDeviceId && (qualifiedDeviceGroupCounts.get(resolvedDeviceId) ?? 0) > 1
    );

    // Entity-level area override (resolved before device area fallback for matching)
    let entityAreaId: string | undefined;
    if (primaryEntity) {
      entityAreaId = getEntityReg(primaryEntity.entity_id)?.area_id || undefined;
    }
    if (!entityAreaId) {
      for (const e of entities) {
        const area = getEntityReg(e.entity_id)?.area_id;
        if (area) {
          entityAreaId = area;
          break;
        }
      }
    }
    if (!entityAreaId && allAttrs.source_entity_id) {
      entityAreaId = getEntityReg(allAttrs.source_entity_id)?.area_id || undefined;
    }
    if (!entityAreaId && companionBatterySensor) {
      entityAreaId = getEntityReg(companionBatterySensor.entity_id)?.area_id || undefined;
    }

    const primaryAreaId = entityAreaId || devReg?.area_id || undefined;

    // Battery level resolution
    const extractAttrLevel = (e: HassEntity | undefined): number | null => {
      if (!e?.attributes) return null;
      return (
        parseBatteryLevel(e.attributes.battery_level) ??
        parseBatteryLevel(e.attributes.battery) ??
        parseBatteryLevel(e.attributes.battery_percentage)
      );
    };

    let batteryLevel: number | null = plusSensor ? parseBatteryLevel(plusSensor.state) : null;

    if (batteryLevel === null && allAttrs.source_entity_id && states[allAttrs.source_entity_id]) {
      const src = states[allAttrs.source_entity_id];
      batteryLevel = extractAttrLevel(src) ?? parseBatteryLevel(src.state);
    }

    if (batteryLevel === null) {
      for (const e of entities) {
        const lvl = extractAttrLevel(e);
        if (lvl !== null) {
          batteryLevel = lvl;
          break;
        }
      }
    }

    if (batteryLevel === null && companionBatterySensor) {
      batteryLevel =
        extractAttrLevel(companionBatterySensor) ?? parseBatteryLevel(companionBatterySensor.state);
    }

    let deviceBatterySensor: HassEntity | undefined;
    if (resolvedDeviceId && !isMultiBatteryDevice) {
      // Single-battery device lookup on resolvedDeviceId
      let firstDeviceBattery: HassEntity | undefined;
      for (const [eId, st] of Object.entries(states)) {
        if (!eId.startsWith('sensor.')) continue;
        const r = getEntityReg(eId);
        if (r?.device_id !== resolvedDeviceId || r?.platform === 'battery_notes') continue;
        if (isTypeSensor(st, r) || isReplacedSensor(st, r)) continue;
        if (st?.attributes?.device_class === 'battery') {
          if (!firstDeviceBattery) firstDeviceBattery = st;
          if (parseBatteryLevel(st.state) !== null) {
            deviceBatterySensor = st;
            break;
          }
        }
      }
      if (!deviceBatterySensor) {
        for (const [eId, st] of Object.entries(states)) {
          const r = getEntityReg(eId);
          if (r?.device_id !== resolvedDeviceId || r?.platform === 'battery_notes') continue;
          if (isHardwareBatterySensor(eId, st, r) && parseBatteryLevel(st.state) !== null) {
            deviceBatterySensor = st;
            break;
          }
        }
      }
      if (!deviceBatterySensor) {
        for (const [eId, st] of Object.entries(states)) {
          const r = getEntityReg(eId);
          if (r?.device_id !== resolvedDeviceId || r?.platform === 'battery_notes') continue;
          if (extractAttrLevel(st) !== null) {
            deviceBatterySensor = st;
            break;
          }
        }
      }
      if (!deviceBatterySensor && firstDeviceBattery) {
        deviceBatterySensor = firstDeviceBattery;
      }

      if (batteryLevel === null && deviceBatterySensor) {
        batteryLevel =
          extractAttrLevel(deviceBatterySensor) ??
          (deviceBatterySensor.entity_id.startsWith('sensor.')
            ? parseBatteryLevel(deviceBatterySensor.state)
            : null);
      }
    } else if (resolvedDeviceId && isMultiBatteryDevice && batteryLevel === null) {
      // Multi-battery device (e.g., Danfoss Icon): match hardware entity by unique baseName or unique entity-level area_id
      const hwCandidates: { entityId: string; entity: HassEntity; level: number; areaId?: string }[] = [];
      for (const [eId, st] of Object.entries(states)) {
        const r = getEntityReg(eId);
        if (r?.device_id !== resolvedDeviceId || r?.platform === 'battery_notes') continue;
        if (isTypeSensor(st, r) || isReplacedSensor(st, r) || isLowSensor(st, r) || isButtonEntity(st, r)) {
          continue;
        }
        const level = isHardwareBatterySensor(eId, st, r)
          ? parseBatteryLevel(st.state) ?? extractAttrLevel(st)
          : extractAttrLevel(st);
        if (level !== null) {
          hwCandidates.push({
            entityId: eId,
            entity: st,
            level,
            areaId: r?.area_id || undefined,
          });
        }
      }

      const nameMatches = hwCandidates.filter(c => {
        const cBase = getBaseName(c.entityId);
        return (
          (baseName && !isGenericName(baseName) && areBaseNamesRelated(cBase, baseName)) ||
          (srcBase && !isGenericName(srcBase) && areBaseNamesRelated(cBase, srcBase))
        );
      });

      let chosen: (typeof hwCandidates)[number] | undefined;
      if (nameMatches.length === 1) {
        chosen = nameMatches[0];
      } else if (entityAreaId && entityAreaId !== devReg?.area_id) {
        const areaMatches = hwCandidates.filter(c => c.areaId === entityAreaId);
        if (areaMatches.length === 1) {
          chosen = areaMatches[0];
        }
      }

      if (chosen) {
        deviceBatterySensor = chosen.entity;
        batteryLevel = chosen.level;
      }
    }

    if (batteryLevel === null && allAttrs.battery_last_reported_level !== undefined) {
      batteryLevel = parseBatteryLevel(allAttrs.battery_last_reported_level);
    }

    // Battery state resolution (low / medium / high) for devices without a percentage
    let batteryState: BatteryStateLevel | null = null;
    let batteryStateEntity: HassEntity | undefined;
    if (batteryLevel === null) {
      const stateCandidates: HassEntity[] = [];
      if (plusSensor) stateCandidates.push(plusSensor);
      if (allAttrs.source_entity_id && states[allAttrs.source_entity_id]) {
        stateCandidates.push(states[allAttrs.source_entity_id]);
      }
      if (companionBatterySensor) stateCandidates.push(companionBatterySensor);
      stateCandidates.push(...entities);

      for (const c of stateCandidates) {
        const fromAttr = parseBatteryState(c.attributes?.battery_state);
        if (fromAttr) {
          batteryState = fromAttr;
          batteryStateEntity = c;
          break;
        }
        if (isBatteryStateEntity(c.entity_id, c, getEntityReg(c.entity_id))) {
          const fromState = parseBatteryState(c.state);
          if (fromState) {
            batteryState = fromState;
            batteryStateEntity = c;
            break;
          }
        }
      }

      if (!batteryState) {
        for (const prefix of [baseName, baseWithoutSub, srcBase]) {
          if (!prefix || isGenericName(prefix)) continue;
          const candidate = states[`sensor.${prefix}_battery_state`];
          const fromState = candidate ? parseBatteryState(candidate.state) : null;
          if (candidate && fromState) {
            batteryState = fromState;
            batteryStateEntity = candidate;
            break;
          }
        }
      }

      if (!batteryState && resolvedDeviceId && !isMultiBatteryDevice) {
        for (const [eId, st] of Object.entries(states)) {
          const r = getEntityReg(eId);
          if (r?.device_id !== resolvedDeviceId) continue;
          if (!isBatteryStateEntity(eId, st, r)) continue;
          batteryStateEntity = st;
          batteryState = parseBatteryState(st.state);
          if (batteryState) break;
        }
      }
    }

    let areaName = primaryAreaId
      ? registries?.areas?.get(primaryAreaId)?.name || hass.areas?.[primaryAreaId]?.name
      : undefined;

    if (!areaName && (allAttrs.area || allAttrs.area_name)) {
      areaName = allAttrs.area_name || allAttrs.area;
    }

    let name = '';

    // 1. Manual override in card configuration
    if (config.device_names) {
      name =
        config.device_names[baseName] ||
        (allAttrs.source_entity_id ? config.device_names[allAttrs.source_entity_id] : '') ||
        (!isMultiBatteryDevice && deviceId ? config.device_names[deviceId] : '') ||
        '';
    }

    // If Battery Notes was attached to a specific source entity (e.g. climate.danfoss_office),
    // the source entity's friendly name represents the actual unit/room!
    if (!name && allAttrs.source_entity_id && states[allAttrs.source_entity_id]?.attributes?.friendly_name) {
      const cleaned = cleanDeviceName(states[allAttrs.source_entity_id].attributes.friendly_name!);
      if (cleaned && !isGenericName(cleaned)) {
        name = cleaned;
      }
    }

    if (!name && allAttrs.source_entity_id) {
      const srcReg = getEntityReg(allAttrs.source_entity_id);
      if (srcReg?.name) {
        const cleaned = cleanDeviceName(srcReg.name);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }
    }

    if (isMultiBatteryDevice) {
      // On multi-battery devices (e.g. Danfoss Icon with multiple thermostats),
      // prioritize the specific thermostat/battery entity name over the parent gateway name!

      if (!name && primaryEntity) {
        const entReg = getEntityReg(primaryEntity.entity_id);
        if (entReg?.name) {
          const cleaned = cleanDeviceName(entReg.name);
          if (cleaned && !isGenericName(cleaned)) {
            name = cleaned;
          }
        }
      }

      if (!name && primaryEntity?.attributes?.friendly_name) {
        const cleaned = cleanDeviceName(primaryEntity.attributes.friendly_name);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }

      if (!name && companionBatterySensor?.attributes?.friendly_name) {
        const cleaned = cleanDeviceName(companionBatterySensor.attributes.friendly_name);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }

      if (!name && deviceBatterySensor?.attributes?.friendly_name) {
        const cleaned = cleanDeviceName(deviceBatterySensor.attributes.friendly_name);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }

      if (!name) {
        for (const e of entities) {
          const rawFriendly = e.attributes?.friendly_name;
          if (rawFriendly) {
            const cleaned = cleanDeviceName(rawFriendly);
            if (cleaned && !isGenericName(cleaned)) {
              name = cleaned;
              break;
            }
          }
        }
      }

      if (!name && allAttrs.device_name) {
        const cleaned = cleanDeviceName(allAttrs.device_name);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }

      const parentName = devReg?.name_by_user || devReg?.name;
      if (!name && parentName && !isGenericName(parentName)) {
        if (areaName && !parentName.toLowerCase().includes(areaName.toLowerCase())) {
          name = `${parentName} ${areaName}`;
        } else if (baseName && !isGenericName(baseName)) {
          name = `${parentName} ${baseName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}`;
        } else {
          name = parentName;
        }
      } else if (
        name &&
        parentName &&
        name.toLowerCase() === parentName.toLowerCase() &&
        areaName &&
        !name.toLowerCase().includes(areaName.toLowerCase())
      ) {
        name = `${name} ${areaName}`;
      }
    } else {
      if (!name && devReg?.name_by_user && !isGenericName(devReg.name_by_user)) {
        name = devReg.name_by_user;
      }

      if (!name && devReg?.name && !isGenericName(devReg.name)) {
        name = devReg.name;
      }

      if (!name && allAttrs.device_name) {
        const cleaned = cleanDeviceName(allAttrs.device_name);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }

      if (!name && primaryEntity) {
        const entReg = getEntityReg(primaryEntity.entity_id);
        if (entReg?.name) {
          const cleaned = cleanDeviceName(entReg.name);
          if (cleaned && !isGenericName(cleaned)) {
            name = cleaned;
          }
        }
      }

      if (!name && companionBatterySensor?.attributes?.friendly_name) {
        const cleaned = cleanDeviceName(companionBatterySensor.attributes.friendly_name);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }

      if (!name) {
        for (const e of entities) {
          const rawFriendly = e.attributes?.friendly_name;
          if (rawFriendly) {
            const cleaned = cleanDeviceName(rawFriendly);
            if (cleaned && !isGenericName(cleaned)) {
              name = cleaned;
              break;
            }
          }
        }
      }

      if (!name && allAttrs.source_entity_id && states[allAttrs.source_entity_id]?.attributes?.friendly_name) {
        const cleaned = cleanDeviceName(states[allAttrs.source_entity_id].attributes.friendly_name!);
        if (cleaned && !isGenericName(cleaned)) {
          name = cleaned;
        }
      }
    }

    // 9. Sibling entities with the same base prefix in hass.states (e.g. smoke alarm, status, etc.)
    if (!name && baseName && !isGenericName(baseName)) {
      const basePrefix = baseName.toLowerCase();
      const baseNoSub = baseWithoutSub.toLowerCase();

      for (const [sId, sEntity] of Object.entries(states)) {
        if (!entities.some(e => e.entity_id === sId) && sEntity.attributes?.friendly_name) {
          const sObjId = sId.includes('.') ? sId.split('.')[1].toLowerCase() : sId.toLowerCase();
          if (sObjId.startsWith(basePrefix) || (baseNoSub.length >= 6 && sObjId.startsWith(baseNoSub))) {
            const cleaned = cleanSiblingDeviceName(sEntity.attributes.friendly_name);
            if (cleaned && !isGenericName(cleaned)) {
              name = cleaned;
              break;
            }
          }
        }
      }
    }

    // 10. Combine with areaName if areaName is known
    if (areaName) {
      if (!name) {
        name = `${areaName} Rauchmelder`;
      } else if (!name.toLowerCase().includes(areaName.toLowerCase())) {
        if (/^(?:smoke[_\-\s]*alarm|rauchmelder|sensor|alarm)$/i.test(name.trim())) {
          name = `${areaName} ${name}`;
        }
      }
    }

    // 11. Format technical device name fallback (e.g. "Smoke Alarm 1")
    if (!name && !isGenericName(baseName)) {
      name = formatTechnicalDeviceName(baseName);
    }

    // Safety: If name is still generic (e.g. "Batterie-Typ" or empty), do NOT show it as a device!
    if (isGenericName(name)) {
      continue;
    }

    // Battery Type & Quantity resolution
    let bType = allAttrs.battery_type || '';
    if (
      !bType &&
      typeSensor &&
      typeSensor.state &&
      typeSensor.state !== 'unknown' &&
      typeSensor.state !== 'unavailable'
    ) {
      bType = typeSensor.state;
    }
    const bQty = Number(allAttrs.battery_quantity) || 1;
    let bTypeAndQty = allAttrs.battery_type_and_quantity || '';
    if (!bTypeAndQty && bType) {
      bTypeAndQty = bQty > 1 ? `${bQty}x ${bType}` : bType;
    }

    // Last Replaced resolution
    let lastReplaced: Date | null = null;
    let lastReplacedStr = '';
    const rawDate = replacedSensor?.state || allAttrs.battery_last_replaced;
    if (rawDate && rawDate !== 'unavailable' && rawDate !== 'unknown') {
      lastReplacedStr = rawDate;
      const d = new Date(rawDate);
      if (!isNaN(d.getTime())) {
        lastReplaced = d;
      }
    }

    // Low Battery status
    const threshold = config.filter_threshold ?? 20;
    const isLow = Boolean(
      lowSensor?.state === 'on' ||
        allAttrs.battery_low === true ||
        (batteryLevel !== null && batteryLevel <= threshold) ||
        batteryState === 'low'
    );

    // Button Entity
    let buttonEntityId = buttonEntity?.entity_id;
    if (!buttonEntityId && states[`button.${baseName}_battery_replaced`]) {
      buttonEntityId = `button.${baseName}_battery_replaced`;
    } else if (!buttonEntityId && states[`button.${baseName}_batterie_ersetzt`]) {
      buttonEntityId = `button.${baseName}_batterie_ersetzt`;
    } else if (!buttonEntityId && baseWithoutSub && states[`button.${baseWithoutSub}_battery_replaced`]) {
      buttonEntityId = `button.${baseWithoutSub}_battery_replaced`;
    } else if (!buttonEntityId && baseWithoutSub && states[`button.${baseWithoutSub}_batterie_ersetzt`]) {
      buttonEntityId = `button.${baseWithoutSub}_batterie_ersetzt`;
    } else if (!buttonEntityId) {
      const baseNumMatch = baseName.match(/^(.+)_(\d+)$/);
      if (baseNumMatch && states[`button.${baseNumMatch[1]}_battery_replaced_${baseNumMatch[2]}`]) {
        buttonEntityId = `button.${baseNumMatch[1]}_battery_replaced_${baseNumMatch[2]}`;
      }
    }

    const isUnavailable =
      plusSensor?.state === 'unavailable' ||
      primaryEntity?.state === 'unavailable' ||
      typeSensor?.state === 'unavailable' ||
      Boolean(allAttrs.source_entity_id && states[allAttrs.source_entity_id]?.state === 'unavailable') ||
      companionBatterySensor?.state === 'unavailable' ||
      deviceBatterySensor?.state === 'unavailable' ||
      batteryStateEntity?.state === 'unavailable';

    const clickableEntityId =
      plusSensor?.entity_id ||
      (allAttrs.source_entity_id && states[allAttrs.source_entity_id] ? allAttrs.source_entity_id : undefined) ||
      companionBatterySensor?.entity_id ||
      deviceBatterySensor?.entity_id ||
      batteryStateEntity?.entity_id ||
      primaryEntity.entity_id;

    result.push({
      id: group.id,
      deviceId: resolvedDeviceId || deviceId,
      sourceEntityId: allAttrs.source_entity_id,
      entityId: clickableEntityId,
      name,
      area: areaName,
      batteryLevel,
      batteryState,
      batteryType: bType,
      batteryQuantity: bQty,
      batteryTypeAndQuantity: bTypeAndQty || '-',
      lastReplaced,
      lastReplacedStr,
      lastReported: allAttrs.battery_last_reported ? new Date(allAttrs.battery_last_reported) : null,
      isLow,
      note: allAttrs.note,
      buttonEntityId,
      isUnavailable,
      hasPlusSensor,
      state: primaryEntity.state,
    });
  }

  return result;
}

export type BatterySortColumn = 'battery' | 'name' | 'type' | 'last_replaced' | 'status' | 'area';
export type SortDirection = 'asc' | 'desc';

/**
 * Sorts extracted battery device items while keeping healthy devices without a battery % at the bottom.
 */
export function sortBatteryDevices(
  devices: BatteryDeviceItem[],
  sortBy: BatterySortColumn,
  sortDirection: SortDirection = 'asc',
  unavailableFirst = false
): BatteryDeviceItem[] {
  const effectiveLevel = (d: BatteryDeviceItem): number | null =>
    d.batteryLevel ?? batteryStateToLevel(d.batteryState);
  const isHealthyUnknown = (d: BatteryDeviceItem) =>
    effectiveLevel(d) === null && !d.isUnavailable && !d.isLow;

  return [...devices].sort((a, b) => {
    if (unavailableFirst) {
      if (a.isUnavailable && !b.isUnavailable) return -1;
      if (!a.isUnavailable && b.isUnavailable) return 1;
    }

    let comparison = 0;
    switch (sortBy) {
      case 'battery': {
        const healthyNullA = isHealthyUnknown(a);
        const healthyNullB = isHealthyUnknown(b);
        if (healthyNullA && healthyNullB) return a.name.localeCompare(b.name);
        if (healthyNullA && !healthyNullB) return 1;
        if (!healthyNullA && healthyNullB) return -1;

        const levelA = effectiveLevel(a) ?? -1;
        const levelB = effectiveLevel(b) ?? -1;
        comparison = levelA - levelB;
        if (comparison === 0) {
          comparison = a.name.localeCompare(b.name);
        }
        break;
      }
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'area': {
        const areaA = a.area || '';
        const areaB = b.area || '';
        if (!areaA && areaB) return 1;
        if (areaA && !areaB) return -1;
        const cmp = areaA.localeCompare(areaB) || a.name.localeCompare(b.name);
        return sortDirection === 'asc' ? cmp : -cmp;
      }
      case 'type':
        comparison = a.batteryTypeAndQuantity.localeCompare(b.batteryTypeAndQuantity);
        break;
      case 'last_replaced': {
        const timeA = a.lastReplaced?.getTime() ?? 0;
        const timeB = b.lastReplaced?.getTime() ?? 0;
        comparison = timeA - timeB;
        break;
      }
      case 'status': {
        const rank = (d: BatteryDeviceItem) => (d.isUnavailable ? 0 : d.isLow ? 1 : 2);
        const rankA = rank(a);
        const rankB = rank(b);
        if (rankA !== rankB) {
          comparison = rankA - rankB;
        } else {
          const batA = effectiveLevel(a) ?? (rankA === 2 ? 101 : -1);
          const batB = effectiveLevel(b) ?? (rankB === 2 ? 101 : -1);
          comparison = batA !== batB ? batA - batB : a.name.localeCompare(b.name);
        }
        break;
      }
    }
    return sortDirection === 'asc' ? comparison : -comparison;
  });
}

export interface PaginationState {
  effectiveLimit: number;
  remainingCount: number;
  nextStep: number;
  canShowMore: boolean;
  canShowLess: boolean;
}

export function computePagination(
  totalMatching: number,
  displayedRows: number,
  initialRows?: number,
  stepRows?: number,
  maxRows?: number
): PaginationState {
  const numInit = typeof initialRows === 'number' ? initialRows : Number(initialRows);
  const init = !isNaN(numInit) && numInit > 0 && typeof initialRows !== 'boolean' ? Math.floor(numInit) : 0;

  const numStep = typeof stepRows === 'number' ? stepRows : Number(stepRows);
  const step = !isNaN(numStep) && numStep > 0 && typeof stepRows !== 'boolean' ? Math.floor(numStep) : (init > 0 ? init : 10);

  let effectiveLimit = totalMatching;
  if (init > 0) {
    effectiveLimit = displayedRows > 0 ? displayedRows : init;
  }

  if (maxRows && maxRows > 0) {
    effectiveLimit = Math.min(effectiveLimit, maxRows);
  }

  effectiveLimit = Math.min(totalMatching, effectiveLimit);

  const visibleCount = effectiveLimit;
  const remainingCount = Math.max(0, totalMatching - visibleCount);
  const nextStep = Math.min(step, remainingCount);
  const canShowMore = remainingCount > 0 && (!maxRows || visibleCount < maxRows);
  const canShowLess = init > 0 && visibleCount > init;

  return {
    effectiveLimit,
    remainingCount,
    nextStep,
    canShowMore,
    canShowLess,
  };
}

export function sanitizeCardConfig(config: BatteryNotesCardConfig): BatteryNotesCardConfig {
  const cleanConfig: BatteryNotesCardConfig = { ...config };

  if (cleanConfig.initial_rows !== undefined) {
    const num = Number(cleanConfig.initial_rows);
    if (typeof cleanConfig.initial_rows === 'boolean' || isNaN(num) || num <= 0) {
      delete cleanConfig.initial_rows;
    } else {
      cleanConfig.initial_rows = Math.floor(num);
    }
  }

  if (cleanConfig.step_rows !== undefined) {
    const num = Number(cleanConfig.step_rows);
    if (typeof cleanConfig.step_rows === 'boolean' || isNaN(num) || num <= 0) {
      delete cleanConfig.step_rows;
    } else {
      cleanConfig.step_rows = Math.floor(num);
    }
  }

  if (cleanConfig.title !== undefined && typeof cleanConfig.title !== 'string') {
    delete cleanConfig.title;
  }

  if (cleanConfig.icon !== undefined && typeof cleanConfig.icon !== 'string') {
    delete cleanConfig.icon;
  }

  if (cleanConfig.sort_by !== undefined) {
    const validSorts = ['battery', 'name', 'type', 'last_replaced', 'status', 'area'];
    if (!validSorts.includes(cleanConfig.sort_by)) {
      cleanConfig.sort_by = 'battery';
    }
  }

  if (cleanConfig.show_area !== undefined && typeof cleanConfig.show_area !== 'boolean') {
    cleanConfig.show_area = Boolean(cleanConfig.show_area);
  }

  if (cleanConfig.always_show_area !== undefined && typeof cleanConfig.always_show_area !== 'boolean') {
    cleanConfig.always_show_area = Boolean(cleanConfig.always_show_area);
  }

  if (cleanConfig.unavailable_first !== undefined && typeof cleanConfig.unavailable_first !== 'boolean') {
    cleanConfig.unavailable_first = Boolean(cleanConfig.unavailable_first);
  }

  if (cleanConfig.battery_plus_only !== undefined && typeof cleanConfig.battery_plus_only !== 'boolean') {
    cleanConfig.battery_plus_only = Boolean(cleanConfig.battery_plus_only);
  }

  return cleanConfig;
}

export function parseEditorValue(target: {
  type?: string;
  tagName?: string;
  checked?: boolean;
  value?: string;
}): any {
  if (target.type === 'checkbox') {
    return Boolean(target.checked);
  }
  if (target.tagName === 'HA-SWITCH' || target.tagName === 'HA-CHECKBOX') {
    return Boolean(target.checked);
  }
  if (target.type === 'number') {
    const raw = target.value;
    if (raw === '' || raw === null || raw === undefined) {
      return undefined;
    }
    const parsed = Number(raw);
    return isNaN(parsed) || parsed <= 0 ? undefined : Math.floor(parsed);
  }
  const val = target.value;
  if (typeof val === 'string' && val.trim() === '') {
    return undefined;
  }
  return val;
}

