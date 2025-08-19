import { BadRequestException, Body, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { Express } from 'express';
import { GenerateTextDto } from './dto/generate-text.dto';

@Controller('gemini')
export class GeminiController {
    constructor(private readonly geminiService: GeminiService) { }

    @Post('get-text')
    async generateText(@Body() generateTextDto: GenerateTextDto) {
        if (!generateTextDto.prompt) {
            throw new BadRequestException('Prompt text is required.');
        }
        return await this.geminiService.generateText(generateTextDto.prompt)
    }

    @Post('get-image-text')
    @UseInterceptors(FileInterceptor('file'))
    async generateFromImage(@UploadedFile() file: Express.Multer.File, @Body('prompt') prompt: string) {
        if (!file) {
            throw new BadRequestException('An image file is required.');
        }
        if (!prompt) {
            throw new BadRequestException('A text prompt is required.');
        }
        return this.geminiService.generateTextfromImage(prompt, file.buffer, file.mimetype)
    }
}
