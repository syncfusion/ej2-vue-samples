<template>
<div>
    <div class="control-section">
        <div class="sample-container">
            <div class="default-section">
                <ejs-richtexteditor-ui
                    ref="rteObj"
                    :value="value"
                    :valueFormat="'html'"
                    :toolbarSettings="toolbarSettings"
                    :videoSettings="videoSettings"
                    :audioSettings="audioSettings"
                    :extensions="extensions"
                ></ejs-richtexteditor-ui>
            </div>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the option to insert the media into the Rich Text Editor UI content. Click the audio and video button from the toolbar item to insert the media, or drag and drop audio and video files directly into the editor.</p>
    </div>
    <div id="description">
        <p>Video tools are used to insert a video into the Rich Text Editor UI and click on the video to customize it using a quick toolbar. The quick toolbar has the following items:</p>
        <ul>
            <li><code>Replace</code> – can replace the video with some other video.</li>
            <li><code>Align</code> – align the video with left, right, and justify.</li>
            <li><code>Delete</code> – delete the video.</li>
            <li><code>LayoutOption</code> – display the video as inline or with a break.</li>
            <li><code>Resize</code> – resize the video dimension with resize options.</li>
        </ul>
        <p>Audio tools are used to insert audio and customize it using a quick toolbar. The quick toolbar has the following items:</p>
        <ul>
            <li><code>Replace</code> – can replace the audio with some other audio.</li>
            <li><code>Delete</code> – delete the audio.</li>
            <li><code>Display</code> – display the audio as inline or with a break.</li>
        </ul>
        <p><b>Enabling Extensions</b></p>
        <p>The above features are provided as extensions and have to be included in your application. Add <code>audioExtension</code> and <code>videoExtension</code> to the <code>extensions</code> collection of the editor to use them.</p>
    </div>
</div>
</template>
<script>
import { RichTextEditorUIComponent, basicExtension, alignmentExtension, imageExtension, audioExtension, videoExtension, sourceCodeExtension } from "@syncfusion/ej2-vue-richtexteditor-ui";

const hostUrl = "https://services.syncfusion.com/js/production/";

export default {
    name: "InsertMedia",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data: function () {
        return {
            value:
                "<p>Rich Text Editor allows inserting video and audio from online sources and the local computers where you want to insert a video and audio into your content.</p>" +
                "<p><b>Get started with Quick Toolbar to click on a video</b></p>" +
                "<p>Using the quick toolbar, users can replace, align, display, dimension, and delete the selected video.</p>" +
                '<p><video controls style="width: 30%;"><source src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Ocean-Waves.mp4" type="video/mp4" /></video></p>' +
                "<p><b>Get started with Quick Toolbar to click on an image</b></p>" +
                "<p>Using the quick toolbar, users can replace, align, dimension, and delete the selected image.</p>" +
                '<p><img src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Portrait.png" alt="Portrait" style="width: 300px; height: 300px;" /></p>' +
                "<p><b>Get started with Quick Toolbar to click on an audio</b></p>" +
                "<p>Using the quick toolbar, users can replace, display, and delete the selected audio.</p>" +
                '<p><audio controls><source src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Audio.wav" type="audio/mp3" /></audio></p>',
            toolbarSettings: {
                items: [
                    "Bold", "Italic", "Underline", "|",
                    "Formats", "Alignment", "Quote", "NumberFormatList", "BulletFormatList", "|",
                    "Link", "Image", "Audio", "Video", "|",
                    "SourceCode", "Undo", "Redo"
                ]
            },
            videoSettings: {
                uploadUrl: hostUrl + "api/RichTextEditor/SaveFile",
                removeUrl: hostUrl + "api/RichTextEditor/DeleteFile",
                videoUrl: hostUrl + "RichTextEditor/"
            },
            audioSettings: {
                uploadUrl: hostUrl + "api/RichTextEditor/SaveFile",
                removeUrl: hostUrl + "api/RichTextEditor/DeleteFile",
                audioUrl: hostUrl + "RichTextEditor/"
            },
            extensions: [basicExtension, alignmentExtension, imageExtension, audioExtension, videoExtension, sourceCodeExtension]
        };
    }
};
</script>
