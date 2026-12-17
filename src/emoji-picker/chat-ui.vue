<template>
  <div>
    <div class="control-section">
      <div class="chat-ui-reactions-section">
        <ejs-chatui id="chat-ui-reactions" ref="chatUI"
          :user="currentUser"
          :messages="messages"
          headerText="Design Community"
          :showTimeStamp="true"
          :messageToolbarSettings="toolbarSettings"
          :messageTemplate="'messageTemplate'"
          :footerTemplate="'footerTemplate'">
          <template v-slot:messageTemplate="{ data }">
            <div :class="['chat-message-layout', { 'is-own': isOwn(data.message) }]">
              <div v-if="!isOwn(data.message)" class="chat-avatar-wrapper">
                <img class="chat-message-avatar" :src="data.message.author.avatarUrl || ''" :alt="data.message.author.user">
                <span :class="['chat-avatar-status', data.message.author.id === michale.id ? 'online' : 'busy']"></span>
              </div>
              <div class="chat-message-main">
                <div class="chat-message-meta">
                  <span v-if="!isOwn(data.message)" class="chat-message-author">{{ data.message.author.user }}</span>
                  <span class="chat-message-time">{{ formatTime(data.message.timeStamp) }}</span>
                </div>
                <div class="chat-message-bubble">
                  <div class="chat-message-text">{{ data.message.text || '' }}</div>
                  <div class="chat-reaction-bar" :data-message-id="String(data.message.id)">
                    <button v-for="(reaction, emoji) in reactionsFor(data.message.id)" :key="emoji" type="button"
                      :class="['chat-reaction-chip', { 'e-pressed': reaction.mine }]"
                      :data-emoji="emoji"
                      :aria-pressed="String(reaction.mine)"
                      :aria-label="reactionLabel(emoji, reaction)"
                      @click="toggleReaction(String(data.message.id), emoji)">
                      <span class="chat-reaction-emoji">{{ emoji }}</span>
                      <span class="chat-reaction-count">{{ reaction.count }}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </template>
          <template v-slot:footerTemplate>
            <div class="chat-custom-footer">
              <ejs-emojipicker class="chat-composer-emoji" aria-label="Insert emoji"
                :enablePersistence="true"
                :select="onComposerSelect"
                :close="focusComposerInput">
              </ejs-emojipicker>
              <textarea id="chat-composer-input" class="chat-composer-input e-input" rows="1"
                placeholder="Type a message" aria-label="Type a message"
                @click="saveSelection" @keyup="saveSelection" @select="saveSelection" @input="saveSelection" @blur="saveSelection"
                @keydown="onComposerKeydown"></textarea>
              <button id="chat-composer-send" class="e-btn e-primary chat-composer-send" type="button" aria-label="Send message" @click="sendMessage">
                <span class="e-icons e-send"></span>
              </button>
            </div>
          </template>
        </ejs-chatui>
      </div>
    </div>
    <!-- Single reaction picker, positioned at the clicked toolbar button -->
    <div ref="reactionAnchor" class="chat-reaction-picker-anchor">
      <ejs-emojipicker ref="reactionPicker"
        :showButton="false"
        :enableSearch="false"
        :showRecent="false"
        :popupWidth="260"
        :popupHeight="250"
        :select="onReactionSelect">
      </ejs-emojipicker>
    </div>
    <div id="action-description">
      <p>This sample demonstrates integrating the Syncfusion Emoji Picker with Chat UI. Users can insert emojis into messages and add reactions through the message toolbar.</p>
    </div>
    <div id="description">
      <p>The Emoji Picker is integrated into the Chat UI message composer, allowing users to insert emojis at the input caret. The message toolbar includes an emoji action that opens the default Emoji Picker. Selecting an emoji adds a reaction to the corresponding message, while clicking an existing reaction toggles the current user's reaction.</p>
    </div>
  </div>
</template>
<script>
import { ChatUIComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { EmojiPickerComponent } from '@syncfusion/ej2-vue-emoji-picker';

export default {
  components: {
    'ejs-chatui': ChatUIComponent,
    'ejs-emojipicker': EmojiPickerComponent
  },
  data() {
    const currentUser = { id: 'user1', user: 'You' };
    const charlie = { id: 'user2', user: 'Charlie', avatarUrl: 'src/emoji-picker/images/4.png' };
    const michale = { id: 'user3', user: 'Michale Suyama', avatarUrl: 'src/emoji-picker/images/5.png' };
    return {
      currentUser: currentUser,
      michale: michale,
      messages: [
        { id: 'message-1', author: charlie, text: "Great idea! Let's discuss it in the next meeting.", timeStamp: new Date(2026, 9, 26, 12, 30) },
        { id: 'message-2', author: currentUser, text: 'Sounds good! This community is so inspiring.', timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-3', author: michale, text: "Agreed! Excited to see everyone's ideas.", timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-4', author: charlie, text: 'I am looking forward to the design challenge.', timeStamp: new Date(2026, 10, 28, 13, 55) }
      ],
      // Reactions per message: { emoji: { count, mine } }
      reactionState: {
        'message-1': { '👍': { count: 2, mine: false }, '🎉': { count: 1, mine: false } },
        'message-2': {},
        'message-3': { '❤️': { count: 1, mine: true } },
        'message-4': {}
      },
      nextMessageId: 5,
      activeMessageId: '',
      inputStart: 0,
      inputEnd: 0
    };
  },
  computed: {
    toolbarSettings() {
      return {
        items: [
          { type: 'Button', iconCss: 'chat-reaction-icon', cssClass: 'chat-reaction-toolbar-item' },
          { type: 'Button', iconCss: 'e-icons e-chat-copy' },
          { type: 'Button', iconCss: 'e-icons e-chat-reply' },
          { type: 'Button', iconCss: 'e-icons e-chat-pin' },
          { type: 'Button', iconCss: 'e-icons e-chat-trash' }
        ],
        itemClicked: this.onToolbarItemClicked
      };
    }
  },
  methods: {
    // Message rendering helpers
    isOwn(message) {
      return message.author.id === this.currentUser.id;
    },
    formatTime(timeStamp) {
      const date = timeStamp instanceof Date ? timeStamp : new Date(timeStamp);
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    },
    reactionsFor(messageId) {
      return this.reactionState[String(messageId)] || {};
    },
    reactionLabel(emoji, reaction) {
      return emoji + ', ' + reaction.count + ' reactions' + (reaction.mine ? ', you reacted' : '');
    },
    // Toolbar: the reaction button opens the shared reaction picker
    onToolbarItemClicked(args) {
      if (!args.item || args.item.cssClass !== 'chat-reaction-toolbar-item' || !args.message) {
        return;
      }
      this.activeMessageId = String(args.message.id);
      args.cancel = true;
      this.openReactionPicker(args.event);
    },
    openReactionPicker(event) {
      const target = event && event.target;
      const toolbarButton = target && target.closest ? target.closest('.e-toolbar-item, .e-btn') : null;
      const chatElement = this.$refs.chatUI.ej2Instances.element;
      const rect = toolbarButton ? toolbarButton.getBoundingClientRect() : chatElement.getBoundingClientRect();
      const anchor = this.$refs.reactionAnchor;
      anchor.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - 270)) + 'px';
      anchor.style.top = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 100)) + 'px';
      this.$refs.reactionPicker.ej2Instances.show();
    },
    onReactionSelect(args) {
      if (this.activeMessageId) {
        this.addReaction(this.activeMessageId, args.item.value);
      }
      this.$refs.reactionPicker.ej2Instances.hide();
      this.activeMessageId = '';
    },
    addReaction(messageId, emoji) {
      const reactions = this.reactionState[messageId] || (this.reactionState[messageId] = {});
      const entry = reactions[emoji] || (reactions[emoji] = { count: 0, mine: false });
      if (entry.mine) {
        return;
      }
      entry.count++;
      entry.mine = true;
    },
    toggleReaction(messageId, emoji) {
      const reactions = this.reactionState[messageId];
      const entry = reactions && reactions[emoji];
      if (!entry) {
        return;
      }
      if (entry.mine) {
        entry.count--;
      } else {
        entry.count++;
      }
      entry.mine = !entry.mine;
      if (entry.count <= 0) {
        delete reactions[emoji];
      }
    },
    // Composer: emoji insertion at the caret, send on Enter or click
    getInput() {
      return this.$el.querySelector('#chat-composer-input');
    },
    saveSelection(event) {
      const input = event.target;
      this.inputStart = input.selectionStart;
      this.inputEnd = input.selectionEnd;
    },
    insertAtCaret(value) {
      const input = this.getInput();
      input.setRangeText(value, this.inputStart, this.inputEnd, 'end');
      this.inputStart = this.inputEnd = input.selectionEnd;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
    onComposerSelect(args) {
      this.insertAtCaret(args.item.value);
      this.getInput().focus();
    },
    focusComposerInput() {
      this.getInput().focus();
    },
    onComposerKeydown(event) {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        this.sendMessage();
      }
    },
    sendMessage() {
      const input = this.getInput();
      const text = input.value.trim();
      if (!text) {
        input.focus();
        return;
      }
      const messageId = 'message-' + this.nextMessageId++;
      this.reactionState[messageId] = {};
      this.$refs.chatUI.addMessage({ id: messageId, author: this.currentUser, text: text, timeStamp: new Date() });
      input.value = '';
      this.inputStart = this.inputEnd = 0;
      input.focus();
    }
  }
};
</script>
<style>
    .chat-ui-reactions-section { display: flex; justify-content: center; }
    #chat-ui-reactions {
        width: 100%; max-width: 1220px; height: 560px;
        border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;
    }
    #chat-ui-reactions .chat-message-layout {
        display: flex; align-items: flex-end; gap: 10px;
        width: 100%; box-sizing: border-box; padding: 4px 0 14px;
    }
    #chat-ui-reactions .chat-message-layout.is-own { justify-content: flex-end; }
    #chat-ui-reactions .chat-avatar-wrapper {
        position: relative; flex: 0 0 40px;
        width: 40px; height: 40px; margin-bottom: 12px;
    }
    #chat-ui-reactions .chat-message-avatar {
        display: block; width: 40px; height: 40px;
        border-radius: 50%; object-fit: cover;
    }
    #chat-ui-reactions .chat-avatar-status {
        position: absolute; right: -1px; bottom: -1px;
        width: 12px; height: 12px; border: 2px solid #fff;
        border-radius: 50%; box-sizing: content-box;
    }
    #chat-ui-reactions .chat-avatar-status.online { background: #16a34a; }
    #chat-ui-reactions .chat-avatar-status.busy { background: #e05245; }
    #chat-ui-reactions .chat-message-main {
        display: flex; flex-direction: column; align-items: flex-start;
        min-width: 0; max-width: calc(100% - 50px);
    }
    #chat-ui-reactions .is-own .chat-message-main {
        align-items: flex-end; max-width: 80%;
    }
    #chat-ui-reactions .chat-message-meta {
        display: flex; align-items: center; gap: 6px;
        min-height: 22px; margin: 0 0 4px;
        font-size: 13px; line-height: 20px;
    }
    #chat-ui-reactions .chat-message-author { color: #5146e5; font-weight: 500; }
    #chat-ui-reactions .chat-message-time {
        color: #555; font-size: 12px; white-space: nowrap;
    }
    #chat-ui-reactions .is-own .chat-message-meta {
        justify-content: flex-end; width: 100%;
    }
    #chat-ui-reactions .chat-message-bubble {
        position: relative; display: block; width: fit-content;
        min-width: 280px; max-width: 385px; box-sizing: border-box;
        padding: 9px 12px 20px; border-radius: 12px;
        background: #f1f2f4; color: #171717;
    }
    #chat-ui-reactions .is-own .chat-message-bubble { background: #e1e7ff; }
    #chat-ui-reactions .chat-message-text {
        font-size: 16px; line-height: 1.45;
        white-space: normal; overflow-wrap: anywhere;
    }
    #chat-ui-reactions .chat-reaction-bar {
        position: absolute; left: 10px; bottom: -14px; z-index: 5;
        display: flex; align-items: center; gap: 5px;
        width: max-content; max-width: calc(100% - 20px);
        min-height: 30px; margin: 0; padding: 0; overflow: visible;
    }
    #chat-ui-reactions .is-own .chat-reaction-bar { right: 10px; left: auto; }
    #chat-ui-reactions .chat-reaction-chip {
        display: inline-flex; align-items: center; justify-content: center;
        gap: 5px; min-width: 44px; height: 30px; padding: 0 9px;
        border: 1px solid #d5d5d5; border-radius: 18px;
        background: #fff; color: #333; cursor: pointer;
        font-size: 13px; line-height: 1; white-space: nowrap;
        box-sizing: border-box;
    }
    #chat-ui-reactions .chat-reaction-chip:hover { background: #f5f5f5; }

    #chat-ui-reactions .chat-reaction-chip.e-pressed {
        background: #e9edff; border-color: #635bff;
    }

    #chat-ui-reactions .chat-reaction-emoji { font-size: 16px; line-height: 1; }
    #chat-ui-reactions .chat-reaction-count { font-size: 12px; }
    #chat-ui-reactions .chat-reaction-icon {
        position: relative; display: inline-flex;
        align-items: center; justify-content: center;
        width: 20px; height: 20px; font-size: 19px;
        font-family: Arial, sans-serif; font-style: normal;
    }
    #chat-ui-reactions .chat-reaction-icon::before {
        content: '\263A'; line-height: 1;
    }
    #chat-ui-reactions .chat-reaction-icon::after {
        content: '+'; position: absolute; right: -3px; bottom: -2px;
        display: flex; align-items: center; justify-content: center;
        width: 10px; height: 10px; border: 1px solid currentColor;
        border-radius: 50%; background: #fff;
        font-size: 9px; font-weight: 600; line-height: 1;
    }
    #chat-ui-reactions .chat-reaction-toolbar-item {
        display: inline-flex; align-items: center; justify-content: center;
    }
    #chat-ui-reactions .e-footer {
        display: block !important; width: 100%; min-width: 0;
        padding: 12px 14px; box-sizing: border-box;
    }
    #chat-ui-reactions .chat-custom-footer {
        display: flex; align-items: center; gap: 8px;
        width: 100%; padding: 8px 12px; box-sizing: border-box;
    }
    #chat-ui-reactions .chat-composer-emoji {
        display: inline-flex; align-items: center; justify-content: center;
        flex: 0 0 38px; width: 38px; height: 40px;
    }
    #chat-ui-reactions .chat-composer-emoji:hover { background: #f5f7fa; }
    #chat-ui-reactions .chat-composer-emoji .e-icons { font-size: 22px; }
    #chat-ui-reactions .chat-custom-footer textarea.chat-composer-input {
        flex: 1; min-width: 0; width: 100%;
        height: 40px; min-height: 40px; max-height: 40px;
        resize: none; overflow-y: auto; margin: 0;
        padding: 9px 13px; border: 1px solid #d0d0d0;
        border-radius: 22px; font: inherit;
        line-height: 20px; box-sizing: border-box;
    }
    #chat-ui-reactions .chat-custom-footer textarea.chat-composer-input:focus {
        outline: none; border-color: #635bff;
    }
    #chat-ui-reactions .chat-custom-footer .chat-composer-send {
        display: inline-flex; align-items: center; justify-content: center;
        flex: 0 0 40px; height: 36px; padding: 0;
        border: none; border-radius: 6px;
        background: #5146e5; color: #fff;
    }
    #chat-ui-reactions .chat-custom-footer .chat-composer-send:hover {
        background: #4035d1;
    }
    #chat-ui-reactions .chat-custom-footer .chat-composer-send .e-icons {
        font-size: 20px; color: #fff;
    }
    .chat-reaction-picker-anchor {
        position: fixed; width: 1px; height: 1px;
        z-index: 10000; pointer-events: none;
    }
    @media screen and (max-width: 600px) {
        #chat-ui-reactions { height: 520px; }
        #chat-ui-reactions .chat-message-main { max-width: calc(100% - 50px); }
        #chat-ui-reactions .chat-message-bubble {
            min-width: 0; max-width: 100%;
        }
        #chat-ui-reactions .is-own .chat-message-main { max-width: 85%; }
        #chat-ui-reactions .e-footer { padding: 8px; }
        #chat-ui-reactions .chat-custom-footer {
            grid-template-columns: 48px minmax(0, 1fr) 48px; gap: 7px;
        }
        #chat-ui-reactions .chat-composer-emoji {
            width: 48px; min-width: 48px; height: 48px;
        }
        #chat-ui-reactions .chat-custom-footer textarea.chat-composer-input {
            height: 48px; min-height: 48px; max-height: 48px;
            padding: 0 14px;
        }
        #chat-ui-reactions .chat-custom-footer .chat-composer-send {
            width: 48px; min-width: 48px; height: 48px;
        }
    }
</style>
