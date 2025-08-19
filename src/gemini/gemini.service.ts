import { Content, GenerativeModel, GoogleGenerativeAI } from '@google/generative-ai';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GeminiService {
    private readonly logger = new Logger(GeminiService.name)
    private readonly genAI: GoogleGenerativeAI
    private readonly textModel: GenerativeModel
    private readonly visionModel: GenerativeModel

    constructor(private readonly configService: ConfigService) {
        const apiKey = this.configService.get<string>('GEMINI_API_KEY')!

        this.genAI = new GoogleGenerativeAI(apiKey)

        this.textModel = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
        this.visionModel = this.genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    }

    async generateText(prompt: string): Promise<string> {
        try {
            this.logger.log(`Generating text for prompt ${prompt}`)
            const result = await this.textModel.generateContent(prompt)
            console.log("Result ->", result)
            const response = result.response
            console.log("Response ->", response)
            const text = response.text()
            this.logger.log('Text generation successful')
            return text
        } catch (err) {
            this.logger.error('Error generating text', err)
            throw new Error('Failed to generate text from the API')
        }
    }

    async generateTextfromImage(prompt: string, imageBuffer: Buffer, mimeType: string): Promise<string> {
        try {
            this.logger.log(`Generating text for prompt with image (MIME type: ${mimeType})`);
            const imageDetails = {
                inlineData: {
                    data: imageBuffer.toString('base64'),
                    mimeType
                }
            }
            const result = await this.visionModel.generateContent([prompt, imageDetails])
            const response = result.response
            const text = response.text()
            this.logger.log('Image text generation successful.');
            return text;
        } catch (err) {
            this.logger.error('Error generating text from image', err);
            throw new Error('Failed to generate text from image');
        }
    }

    async rememberChat(history: Content[], newMessage: string): Promise<string> {
        try {
            this.logger.log(`Continuing chat with history. New message: ${newMessage}`)
            const chat = this.textModel.startChat({ history })
            const result = await chat.sendMessage(newMessage)
            const response = result.response
            const text = response.text()
            this.logger.log("Text generated")

            return text
        } catch (err) {
            this.logger.error('Error in chat session', err);
            throw new Error('Failed to continue chat.');
        }
    }
}
