<script lang="ts" setup>
import type {
  Placement,
  Side,
  OffsetOptions,
  ShiftOptions,
} from '@floating-ui/dom'
import { computePosition, flip, offset, arrow, shift } from '@floating-ui/dom'
import type { Ref } from 'vue'
import {
  watch,
  computed,
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUnmount,
  inject,
} from 'vue'
import type { TooltipDelay } from './types'
import { TooltipGroupKey } from './group'

const props = withDefaults(
  defineProps<{
    /**
     * Where the tooltip should be placed relative to the target.
     */
    placement?: Placement
    /**
     * Background color of the tooltip.
     */
    color?: 'light' | 'dark'
    /**
     * Disable the tooltip.
     * This hides the popper and makes the tooltip inactive.
     */
    disabled?: boolean
    /**
     * If true, the tooltip will be hidden when hovering the popper/tooltip
     */
    interactive?: boolean
    /**
     * If set, the tooltip will always respect the given placement
     */
    forcePlacement?: boolean
    /**
     * If true, the tooltip will be open.
     */
    open?: boolean
    /**
     * The padding between the arrow and the edges of the floating element. The default is 24px
     */
    arrowPadding?: number
    /**
     * Options for shifting the floating element to keep it in view. The default is `{ padding: 16 }`
     */
    shiftOptions?: ShiftOptions
    /**
     * Options for translating the floating element along the specified axes.
     * The default is 16px
     */
    offsetOptions?: OffsetOptions | number
    /**
     * Milliseconds to wait before opening and closing on hover. A number
     * applies to both. Keyboard focus always opens immediately. Inside a
     * `TooltipGroup`, this overrides the group's delay, and the open delay is
     * skipped while another tooltip in the group is open.
     */
    delay?: TooltipDelay
    /**
     * Hide the arrow pointing at the trigger.
     */
    hideArrow?: boolean
  }>(),
  {
    color: 'light',
    arrowPadding: 24,
    shiftOptions: () => ({ padding: 16 }),
    offsetOptions: 16,
    delay: undefined,
    hideArrow: false,
  },
)

const portalTarget: Ref<HTMLElement | null> = ref(null)
const reference: Ref<HTMLElement | null> = ref(null)
const tooltip: Ref<HTMLElement | null> = ref(null)
const arrowRef: Ref<HTMLElement | null> = ref(null)
const left = ref(0)
const top = ref(0)
const arrowLeft = ref(0)
const arrowTop = ref(0)
const arrowRotate = ref(0)
const arrowXRule: Ref<'left' | 'right'> = ref('left')
const arrowYRule: Ref<'top' | 'bottom'> = ref('top')
const positionComputed = ref(false)
const dropShadowFilter: Ref<string | undefined> = ref(undefined)
const placementSideFinal = ref(props.placement)
const show = ref(false)

const ROTATE_MAP = {
  bottom: 180,
  left: 270,
  top: 0,
  right: 90,
} as const

onBeforeMount(async () => {
  await getTarget()
})

async function getTarget() {
  let portalTargetLocal = document.getElementById('portal-target')
  if (!portalTargetLocal) {
    portalTargetLocal = document.createElement('div')
    portalTargetLocal.id = 'portal-target'
    portalTargetLocal.style.position = 'absolute'
    portalTargetLocal.style.top = '0'
    portalTargetLocal.style.left = '0'
    portalTargetLocal.style.zIndex = '10000'
    document.body.appendChild(portalTargetLocal)
  }
  portalTarget.value = portalTargetLocal
}

const colors = computed(() => {
  switch (props.color) {
    case 'light':
      return {
        svg: 'stroke-none fill-white',
        block: 'text-gray-900 border-transparent',
        background: 'bg-white',
      }
    case 'dark':
      return {
        svg: 'stroke-none fill-gray-900',
        block: 'text-white border-transparent',
        background: 'bg-gray-900',
      }
    default:
      return {}
  }
})

watch(
  () => props.interactive,
  () => {
    if (show.value) {
      placeTooltip()
    }
  },
)

// Bumped on every close so a position calculation still in flight can't
// reopen a tooltip that closed while it waited
let closeCount = 0

async function placeTooltip() {
  const closeCountAtStart = closeCount
  if (
    props.disabled ||
    !reference.value ||
    !tooltip.value ||
    (!props.hideArrow && !arrowRef.value)
  )
    return

  const {
    x,
    y,
    placement,
    middlewareData: { arrow: { x: arrowX, y: arrowY } = {} },
  } = await computePosition(reference.value, tooltip.value, {
    placement: props.placement,
    middleware: [
      offset(props.offsetOptions),
      props.forcePlacement
        ? {
            name: 'no-flip',
            fn: (obj) => obj,
          }
        : flip(),
      shift(props.shiftOptions),
      // The arrow must come after shift so it points at the reference, not
      // where the tooltip was before shift moved it back into view
      props.hideArrow || !arrowRef.value
        ? false
        : arrow({ element: arrowRef.value, padding: props.arrowPadding }),
    ],
  })
  if (closeCountAtStart !== closeCount && !props.open) return
  const placementSide = placement.split('-')[0] as Side
  left.value = x
  top.value = y
  arrowRotate.value = ROTATE_MAP[placementSide]

  dropShadowFilter.value =
    placementSide === 'bottom' || props.color === 'dark'
      ? 'drop-shadow(0 1px 1px rgba(225, 227, 237, .3))'
      : 'drop-shadow(0 1px 1px rgba(225, 227, 237, .8))'

  if (arrowX && arrowY) {
    arrowLeft.value = arrowX
    arrowTop.value = arrowY
    arrowXRule.value = 'left'
    arrowYRule.value = 'top'
  } else if (arrowX) {
    arrowLeft.value = arrowX
    arrowTop.value = props.interactive ? 6 : -10
    arrowXRule.value = 'left'
    arrowYRule.value = placementSide === 'top' ? 'bottom' : 'top'
  } else if (arrowY) {
    arrowTop.value = arrowY + 4
    arrowLeft.value = props.interactive ? 0 : -16
    arrowXRule.value = placementSide === 'left' ? 'right' : 'left'
    arrowYRule.value = 'top'
  }
  positionComputed.value = true
  placementSideFinal.value = placementSide

  show.value = true
}

let openTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined

const group = inject(TooltipGroupKey, null)
const groupId = Symbol('Tooltip')
let groupTimer: ReturnType<typeof setTimeout> | undefined

function getDelay(type: 'open' | 'close') {
  if (group && type === 'open' && group.currentId.value) return 0
  const delay = props.delay ?? group?.delay.value ?? 0
  return typeof delay === 'number' ? delay : delay?.[type] ?? 0
}

function joinGroup() {
  if (!group) return
  clearTimeout(groupTimer)
  group.currentId.value = groupId
}

function leaveGroup() {
  if (!group || group.currentId.value !== groupId) return
  const unset = () => {
    if (group.currentId.value === groupId) group.currentId.value = null
  }
  clearTimeout(groupTimer)
  // Even with no timeout, wait a tick: moving straight onto a sibling fires
  // this tooltip's mouseout before the sibling's mouseover, and the sibling
  // should still see the group as open
  groupTimer = setTimeout(unset, group.timeoutMs.value)
}

if (group) {
  watch(group.currentId, (id) => {
    if (id && id !== groupId && !props.open) {
      closeNow()
    }
  })
}

function clearTimers() {
  clearTimeout(openTimer)
  clearTimeout(closeTimer)
  openTimer = undefined
  closeTimer = undefined
}

function openNow() {
  clearTimers()
  if (props.disabled || props.open) return
  joinGroup()
  placeTooltip()
}

function closeNow() {
  clearTimeout(openTimer)
  clearTimeout(closeTimer)
  openTimer = undefined
  closeTimer = undefined
  closeCount++
  show.value = false
  leaveGroup()
}

function scheduleOpen() {
  if (props.disabled || props.open) return
  clearTimeout(closeTimer)
  closeTimer = undefined
  if (show.value) {
    placeTooltip()
    return
  }
  if (openTimer) return
  const delay = getDelay('open')
  if (delay > 0) {
    openTimer = setTimeout(openNow, delay)
  } else {
    openNow()
  }
}

// An interactive tooltip sits 16px (the default offset) from its trigger;
// this gives the pointer time to cross before the tooltip hides
const INTERACTIVE_CLOSE_GRACE_MS = 100

function scheduleClose(minDelay = 0) {
  if (props.open) return
  clearTimeout(openTimer)
  openTimer = undefined
  if (closeTimer) return
  const delay = Math.max(getDelay('close'), minDelay)
  if (delay > 0) {
    closeTimer = setTimeout(closeNow, delay)
  } else {
    closeNow()
  }
}

// mouseover and mouseout bubble, so moving between the trigger's own children
// would otherwise restart the delay
function isInsideReference(target: EventTarget | null) {
  return target instanceof Node && !!reference.value?.contains(target)
}

function isInsideTooltip(target: EventTarget | null) {
  return target instanceof Node && !!tooltip.value?.contains(target)
}

function onReferenceMouseover(event: MouseEvent) {
  if (isInsideReference(event.relatedTarget)) return
  scheduleOpen()
}

function onReferenceMouseout(event: MouseEvent) {
  if (isInsideReference(event.relatedTarget)) return
  if (props.interactive && isInsideTooltip(event.relatedTarget)) return
  scheduleClose(props.interactive ? INTERACTIVE_CLOSE_GRACE_MS : 0)
}

function onReferenceFocus() {
  if (props.disabled || props.open) return
  openNow()
}

function onReferenceBlur() {
  if (props.open) return
  closeNow()
}

function onTooltipMouseenter() {
  if (props.open) return
  if (props.interactive) {
    clearTimeout(closeTimer)
    closeTimer = undefined
  }
}

function onTooltipMouseleave(event: MouseEvent) {
  if (props.open) return
  if (props.interactive && !isInsideReference(event.relatedTarget)) {
    scheduleClose(INTERACTIVE_CLOSE_GRACE_MS)
  }
}

onBeforeUnmount(() => {
  clearTimers()
  clearTimeout(groupTimer)
  if (group?.currentId.value === groupId) group.currentId.value = null
})

onMounted(() => {
  watch(
    () => [props.open, props.disabled],
    () => {
      if (props.open && !props.disabled) {
        clearTimers()
        // A forced-open tooltip stays out of the group
        leaveGroup()
        placeTooltip()
      } else {
        closeNow()
      }
    },
    { immediate: true },
  )
  // Inline object props are new on every parent render, so these only
  // reposition: closing here would cancel a pending delayed open
  watch(
    () => [
      props.arrowPadding,
      props.placement,
      props.forcePlacement,
      props.shiftOptions,
      props.offsetOptions,
    ],
    () => {
      if (show.value) placeTooltip()
    },
  )
  // Runs after render so the arrow exists before it's positioned
  watch(
    () => props.hideArrow,
    () => {
      if (show.value) placeTooltip()
    },
    { flush: 'post' },
  )
})
</script>

<template>
  <div
    v-bind="$attrs"
    ref="reference"
    @mouseover="onReferenceMouseover"
    @focus="onReferenceFocus"
    @blur="onReferenceBlur"
    @mouseout="onReferenceMouseout"
    @keydown.escape="onReferenceBlur"
  >
    <!-- @slot element to hover on to open the tooltip -->
    <slot />
    <teleport v-if="!disabled" to="#portal-target">
      <div
        ref="tooltip"
        role="tooltip"
        :style="
          positionComputed
            ? `top:${top}px!important;left:${left}px!important;`
            : undefined
        "
        class="absolute"
        :class="[
          {
            invisible: !show && positionComputed && !open,
            'invisible -top-[10000px]': !positionComputed,
          },
          props.interactive ? 'p-[16px]' : undefined,
        ]"
        @mouseenter="onTooltipMouseenter"
        @mouseleave="onTooltipMouseleave"
      >
        <div
          class="rounded border shadow-tooltip"
          :class="[colors.background, colors.block]"
        >
          <svg
            v-if="!hideArrow"
            ref="arrowRef"
            viewBox="0 0 48 24"
            width="24"
            height="12"
            class="absolute z-10"
            :class="colors.svg"
            :style="`
              transform: rotate(${arrowRotate}deg); 
              filter: ${dropShadowFilter};
              ${arrowYRule}:${arrowTop}px!important;
              ${arrowXRule}:${arrowLeft}px!important;`"
            fill="none"
          >
            <rect
              x="0"
              y="-4"
              width="48"
              height="8"
              stroke-width="0"
              stroke-color="red"
            />
            <path
              d="M 0 3 C 12 3 18 18 24 18 C 30 18 36 3 48 3"
              stroke-width="2"
            />
          </svg>
          <div
            class="relative z-20 min-w-[160px] rounded p-[8px] text-center text-[16px] leading-[24px]"
            :class="colors.background"
          >
            <span class="sr-only">Tooltip: </span>
            <!-- @slot content of the tooltip -->
            <slot name="popper" />
          </div>
        </div>
      </div>
    </teleport>
  </div>
</template>
