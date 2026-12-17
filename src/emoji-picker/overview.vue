<template>
  <div>
    <div class="col-lg-12 control-section">
        <div id="overview-control">
            <h3>Emoji Picker</h3>
            <p>Pick an emoji from categories, search by name or keyword, and reuse recent ones.</p>
            <div class="overview-card">
                <div class="overview-picker-area">
                    <ejs-emojipicker id="overview-picker" ref="picker" :select="onSelect"></ejs-emojipicker>
                </div>
                <div class="overview-result" aria-live="polite">
                    <span id="overview-emoji" :class="['overview-emoji', { 'has-value': hasValue }]">{{ emoji }}</span>
                    <div class="overview-details">
                        <span id="overview-name" class="overview-name">{{ name }}</span>
                        <span id="overview-code" class="overview-code">{{ code }}</span>
                        <span id="overview-category" class="overview-category">{{ category }}</span>
                    </div>
                </div>
            </div>
        </div>

    </div>
    <div id="action-description">
        <p>This sample demonstrates the default Emoji Picker with built-in emoji categories, search functionality, and recently used emojis.</p>
    </div>
    <div id="description">
        <ul>
            <li>Displays the built-in emoji collection organized into seven categories.</li>
            <li>Provides category navigation to browse emojis.</li>
            <li>Supports searching emojis by name, keyword, or Unicode code point.</li>
            <li>Displays the selected emoji's value, name, Unicode code points, and category.</li>
            <li>Maintains a Recently Used category to access previously selected emojis.</li>
            <li>Supports keyboard interaction, including Enter, Space, and Escape, with appropriate focus management.</li>
        </ul>
    </div>
  </div>
</template>
<script>
import { EmojiPickerComponent } from '@syncfusion/ej2-vue-emoji-picker';

export default {
  components: {
    'ejs-emojipicker': EmojiPickerComponent
  },
  data() {
    return {
      emoji: '',
      hasValue: false,
      name: 'No emoji selected yet',
      code: '',
      category: ''
    };
  },
  mounted() {
    // The component overwrites the host aria-label at render; reapply a meaningful label.
    this.$refs.picker.ej2Instances.element.setAttribute('aria-label', 'Choose an emoji');
  },
  methods: {
    onSelect(args) {
      const item = args.item;
      this.emoji = item.value;
      this.hasValue = true;
      this.name = item.name;
      this.code = this.toCodePoints(item.value);
      this.category = item.groupBy ? item.groupBy : 'Category';
    },
    toCodePoints(value) {
        let points = [];
        for (let i = 0; i < value.length; i++) {
            let code = value.charCodeAt(i);
            if (code >= 0xD800 && code <= 0xDBFF && i + 1 < value.length) {
                let next = value.charCodeAt(i + 1);
                if (next >= 0xDC00 && next <= 0xDFFF) {
                    code = (code - 0xD800) * 0x400 + next - 0xDC00 + 0x10000;
                    i++;
                }
            }
            let hex = code.toString(16).toUpperCase();
            while (hex.length < 4) {
                hex = '0' + hex;
            }
            points.push('U+' + hex);
        }
        return points.join(' ');
    },
  }
};
</script>
<style>
    #overview-control {
        margin: 30px auto;
        padding-top: 10px;
        text-align: center;
    }

    .overview-card {
        align-items: center;
        border: 1px solid #e0e0e0;
        border-radius: 6px;
        display: inline-flex;
        gap: 32px;
        max-width: 620px;
        padding: 32px 40px;
        text-align: left;
        width: 100%;
    }

    .overview-picker-area {
        flex: none;
    }

    .overview-result {
        align-items: center;
        display: flex;
        flex: 1;
        gap: 20px;
        min-width: 0;
    }

    .overview-emoji {
        display: none;
        flex: none;
        font-size: 48px;
        line-height: 1;
    }

    .overview-emoji.has-value {
        display: inline-block;
    }

    .overview-details {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }

    .overview-name {
        font-size: 16px;
        font-weight: 600;
    }

    .overview-code,
    .overview-category {
        color: #616161;
        font-size: 13px;
        font-weight: 650;
    }

    @media (max-width: 640px) {
        .overview-card {
            flex-direction: column;
            gap: 20px;
            padding: 24px;
        }

        .overview-result {
            flex-direction: column;
            text-align: center;
        }
    }
</style>
