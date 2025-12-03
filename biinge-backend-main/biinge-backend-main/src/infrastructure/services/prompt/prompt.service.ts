import { Injectable } from '@nestjs/common';
import {
  BannerPromptDTO as BannerPromptDTO,
  ChannelSummaryPromptDTO,
  CommentAnalysisPrompt,
  SampleNewsletterPromptDTO,
  StyleGuideDTO,
  ThumbnailPromptDTO,
  ICallToAction
} from './prompt.dto';

@Injectable()
export class PromptGeneratorService {
  generateBannerPrompt() {
    const prompt = `
        Carefully analyze the following youtube channel banner,
        clearly describe what it depicts in the most concise way.
        Identify what it hints about the channel.

        Note: Just what you can see from the bannar, exclude anything else.
        `;

    return prompt;
  }

  generateChannelSummaryPrompt(data: ChannelSummaryPromptDTO) {
    const {
      channelBannerAnalysis: channelBannarAnalysis,
      channelDescription,
      channelName,
    } = data;
    const prompt = `
        Base on the given infomation of a YouTube channel:
        1. Channel Name: ${channelName}
        2. Channel Description: ${channelDescription}
        3. Channel Bannar Analysis: ${channelBannarAnalysis}

        Categorically summarize what the channel is about, describe the type 
        of content it provides.
        `;

    return prompt;
  }

  generateThumbnailPrompt() {
    const prompt = `
        Carefully analyze the following youtube video thumbnail,
        clearly describe what it depicts in the most concise way.
        Identify what it hints about the channel in the following way:
        1. Exact description of texts it contains
        2. Precise categorization (e.g podcast, music video, comedy, memes, etd)
        3. Description of what the thumbnail reveals about the video content 

        Note: Just what you can see from the bannar, exclude anything else.
        `;

    return prompt;
  }

  generateStyleGuidePrompt(data: StyleGuideDTO) {
    const {
      channelName,
      channelDescription,
      channelBannerAnalysis,
      channelThumbnailAnalysis,
      videoContexts,
    } = data;

    const prompt =
      `
    You are tasked with generating a detailed style guide for creating newsletters derived from a specific YouTube channel's videos.` +
      `This style guide will be used consistently to capture and convey the essence of the channel's content in written form. ` +
      `The style guide should be comprehensive and should clearly define the following aspects: ` +
      `Tone: Describe the overall tone of the newsletters. Should it be formal, casual, humorous, or informative? How should the content make the readers feel?` +
      `Mannerisms: Outline any specific language patterns, phrases, or expressions that should be commonly used. Are there any catchphrases or repeated language features that should be incorporated?` +
      `Personality: Define the personality that the newsletter should embody. Should it reflect a friendly mentor, a knowledgeable expert, or a relatable peer? How should this personality come through in the writing?` +
      `Frequently Used Words/Phrases: Identify key words, phrases, and terminology that align with the channel's content and should be consistently used in the newsletters.` +
      `Key Metrics: Determine the metrics to consider for tailoring the newsletter, such as the focus on high-engagement videos, trending topics, or recurring themes. ` +
      `Context Information: You will be provided with the following details to inform your guide: ` +
      `channelName: The name of the YouTube channel. channelDescription: The description of the YouTube channel. channelBannerAnalysis: An analysis of the YouTube channel's banner. ` +
      `channelThumbnailAnalysis: An analysis of the channel's thumbnail (profile picture). videoContexts: A JSON stringified object containing detailed information about the channel's videos, including: ` +
      `1. number: The video index. 2. description: The description of the video. 3. commentCount: The number of comments on the video. 4. favoriteCount: The number of favorites the video has. ` +
      `5. likeCount: The number of likes the video has. 6. viewCount: The number of views the video has. 7. category: The category under which the video is published. 8. thumbnailAnalysis: An analysis of the video thumbnail. ` +
      `9. madeforkids: Whether the video is marked as made for kids (true/false). 10. videoCommentAnalysis: An analysis of the comments on the video. Using the above information, 11. video tags ` +
      `
    craft a style guide that will ensure the newsletters align closely with the channel’s identity, maintain consistency across different issues, and resonate well with the channel's audience. ` +
      `Key Goals: Ensure that the Tone is clearly defined and appropriate for the audience. Establish Mannerisms that reflect the channel’s unique style. Capture the Personality of the channel accurately. ` +
      `List Frequently Used Words/Phrases to maintain consistency. Suggest any Key Metrics to monitor or use as a guide for content selection and focus. ` +
      `The final style guide should be actionable, clear, and allow for easy implementation by writers and editors to maintain a consistent voice across all newsletters.

    context:
    channelName: ${channelName}
    channelDescription: ${channelDescription}
    channelBannerAnalysis: ${channelBannerAnalysis}
    channelThumbnailAnalysis: ${channelThumbnailAnalysis}
    videoContexts: ${videoContexts}
    `;
    return prompt;
  }

  generateCommentAnalysisPrompt(data: CommentAnalysisPrompt) {
    const { comments, thumbnailAnalysis } = data;
    const prompt = `
    Given the following comments of a youtube video in triple quotes '''${comments}'''

    The analysis of the video is: """${thumbnailAnalysis}"""

    Write a concise description of what the comments entail in the most concise way. Also mention if the comments are relevant or not.
    
    Note: If the comment is empty or irrelevant, respond only with "the youtube video comments are irrelevant"
    `;
    return prompt;
  }

  generateSampleNewsletterPrompt(data: SampleNewsletterPromptDTO) {
    const {
      styleGuide,
      channelDescription,
      channelName,
      channelBannerAnalysis,
      channelThumbnailAnalysis,
      videoContexts,
    } = data;

    const prompt = `
    You are tasked with generating a newsletter for a YouTube channel based on the information provided. Use the style guide, channel description, banner analysis, thumbnail analysis, and video contexts to craft a relevant newsletter. Here's the information:
    
    - Style Guide: '''${styleGuide}'''
    - Channel Name: "${channelName}"
    - Channel Description: "${channelDescription}"
    - Banner Analysis: "${channelBannerAnalysis}"
    - Thumbnail Analysis: "${channelThumbnailAnalysis}"
    - Video Contexts: '''${videoContexts}'''
    
    ### Instructions:
    1. **Style Guide Evaluation**:
       - Briefly summarize the style guide in one sentence.
       - Assess whether the style guide is relevant to creating a newsletter for this channel (if not, state "the style guide is irrelevant").
       
    2. **Newsletter Creation**:
       If the style guide is relevant:
       - Generate an engaging and informative newsletter tailored for the channel's audience.
       - Use the style guide's tone, mannerisms, personality, and frequently used words as the foundation for writing.
       - Incorporate insights from the channel description, banner analysis, thumbnail analysis, and video contexts to enrich the content.
       - Highlight any new or trending videos, and include key statistics such as view counts, like counts, and comments.
       
       If the style guide is irrelevant:
       - Craft the newsletter using the most appropriate tone and style based on the channel's description, banner, and thumbnail analysis.
    
    3. **Tone and Style**:
       - Ensure the tone and style align with the content and personality of the channel.
       - Keep the language accessible, engaging, and tailored to the audience.

    4. **Transcript**:
        - The video transcript is provided. Make sure you study it well and tailored the newsletter based on relevant things discussed in the video
    
    Return the final newsletter after performing these steps in plain html only format (No CSS). Use a single <div> tag to wrap the entire content. Use <br> tag for line breaks.
    If there is any link in the newsletter, make sure to wrap it in an <a> tag.
    `;
    return prompt;
  }

  generateCallToActionPrompt(data: ICallToAction) {
    const { keywords, channelDescription, channelName } = data;
    const prompt = `
    You are a marketing expert tasked with creating a highly compelling call-to-action (CTA) to encourage users to subscribe to a YouTuber's newsletter.` +
      `The goal is to inspire fans of the YouTuber to sign up by emphasizing the unique value the newsletter offers.` +
      `Here are the details you need:` +
      `Channel Name: ${channelName}` +
      `Channel Description: ${channelDescription}` +
      `Keywords: ${keywords} (Use these to highlight key topics and areas of interest.)` +
      `Write a persuasive, engaging, and irresistible call-to-action that makes users feel excited about subscribing. The CTA should convey the` +
      `benefits of the newsletter, such as exclusive content, insider information, or updates they won't want to miss. It should sound personal ` +
      `and relevant to the channel's theme, and speak directly to the interests of the audience. End with a clear, action-oriented sentence that ` +
      `encourages them input their email address and click on the subscribe button, to subscribe immediately.` +
      `Note: The call to action should be concise and to the point in **2** short sentences, and should be written in a way that is easy to understand and follow.`


    return prompt;
  }
}
