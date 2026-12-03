<template>
  <details ref="$details" :open="initialOpen">
    <summary
      v-bind="summaryAttributes"
      ref="$summary"
      :class="[CssClasses.summary, headingClassName ?? CssClasses.summaryColor]"
    >
      <span :class="CssClasses.summaryDiv">
        <span :class="CssClasses.icon">
          <slot name="iconEl">
            <Icon v-if="props.icon" />
          </slot>
        </span>
        <span
          v-if="(props.icon || slots.iconEl) && separator"
          :class="CssClasses.separator"
          role="separator"
        />
        <span class="flex-grow grow pr-[16px]">
          <span
            :class="[
              titleClassName ? titleClassName : CssClasses.summaryTitleColor,
              CssClasses.summaryTitle,
            ]"
          >
            {{ title }}
          </span>
          <span
            v-if="description"
            :class="[
              CssClasses.summaryDescription,
              descriptionClassName ?? CssClasses.summaryDescriptionColor,
            ]"
          >
            {{ description }}
          </span>
        </span>
        <IconChevronDownSmall
          strokeColor="gray-300"
          class="open:icon-dark-gray-500"
          :class="CssClasses.chevron"
        />
      </span>
    </summary>
    <div ref="$content" :class="CssClasses.contentWrapper">
      <!-- @slot expandable body of the collapsible accordion -->
      <slot v-if="fullWidthContent" />
      <div v-else :class="CssClasses.content">
        <slot />
      </div>
    </div>
  </details>
</template>

<script lang="ts" setup>
import {
  Component,
  type HTMLAttributes,
  onMounted,
  ref,
  toRaw,
  useSlots,
  watch,
} from 'vue'
import { CssClasses } from '@cypress-design/constants-accordion'
import { DetailsAnimation } from '@cypress-design/details-animation'
import { IconChevronDownSmall } from '@cypress-design/vue-icon'

const slots = useSlots()

const props = defineProps<{
  /**
   * Main indigo title.
   * [NOTE] Its color and font can be customized using `titleClassName`.
   */
  title: string
  /**
   * Second line in the heading.
   */
  description?: string
  /**
   * Icon to be displayed on the left of the the heading. Overridden by the iconEl slot, if one is provided.
   */
  icon?: Component
  /**
   * Should we add a vertical separator between the icon and the text.
   */
  separator?: boolean
  /**
   * Change the font and color of the heading title
   */
  titleClassName?: string
  /**
   * Change the font and color of the heading description
   */
  descriptionClassName?: string
  /**
   * Additional classes to add to the header of the accordion
   * > [NOTE] useful to change the background color of the header
   */
  headingClassName?: string
  /**
   * When using content that needs ti be edge to edge,
   * removes the content wrapper from the content.
   */
  fullWidthContent?: boolean
  open?: boolean
  /**
   * Provides access to the onClick event of the summary element.
   * Allows for custom handling or cancellation of the default behavior.
   */
  onClickSummary?: (event: MouseEvent) => boolean | undefined
  /**
   * Callback triggered when the accordion toggles open or closed.
   * @param open - The new open state of the accordion.
   */
  onToggle?: (open: boolean) => void
  /**
   * Attributes added to the `<summary>` element, such as `data-cy` or `aria-*`.
   * A `class` here is added to the summary's own classes.
   * Use `onClickSummary` to handle header clicks.
   */
  summaryAttributes?: Omit<HTMLAttributes, 'innerHTML' | 'onClick'> & {
    [key: `data-${string}`]: string | number | boolean | undefined
  }
}>()

const $content = ref(null)
const $details = ref<HTMLDetailsElement | null>(null)
const $summary = ref<HTMLElement | null>(null)
const openState = ref(props.open ?? false)
// Bound once. Re-binding `open` to openState would let Vue patch the element
// between our capture listener and DetailsAnimation's click listener, so the
// animation would see the new state and undo it (a real click could never
// close the accordion). After mount, DetailsAnimation and the watcher below
// own the element's `open`.
const initialOpen = props.open ?? false
let detailsAnimation: DetailsAnimation | undefined

// Follow the `open` prop when it changes after mount
watch(
  () => props.open,
  (open) => {
    openState.value = open ?? false
    if (!$details.value) return
    // Cancel an in-flight open/close animation first, or its finish handler
    // would set `open` back the other way.
    if (detailsAnimation?.animation) {
      detailsAnimation.animation.cancel()
      detailsAnimation.animation = null
      if ($content.value) {
        const content = $content.value as HTMLElement
        content.style.height = content.style.overflow = ''
      }
    }
    $details.value.open = openState.value
  },
)

onMounted(function () {
  if ($details.value && $content.value) {
    detailsAnimation = new DetailsAnimation($details.value, $content.value)
  }

  if ($details.value) {
    $details.value.addEventListener('toggle', handleToggle)
  }

  if ($summary.value) {
    $summary.value.addEventListener('click', handleSummaryClick, {
      capture: true,
    })
  }
})

const Icon = toRaw(props.icon)

function handleSummaryClick(event: MouseEvent) {
  if (props.onClickSummary) {
    const result = props.onClickSummary(event)
    if (result === false) {
      event.preventDefault()
      // Also stop DetailsAnimation's listener on the same element.
      event.stopImmediatePropagation()
      return
    }
  }

  openState.value = !openState.value
  if (props.onToggle) {
    props.onToggle(openState.value)
  }
}

function handleToggle() {
  const open = $details.value?.open ?? false
  // A summary click already updated openState and called onToggle.
  // Only report toggles that did not come from a click.
  if (open === openState.value) return
  openState.value = open
  if (props.onToggle) {
    props.onToggle(open)
  }
}
</script>
