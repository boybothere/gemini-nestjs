import { Type } from "class-transformer";
import { IsArray, IsIn, IsNotEmpty, IsString, ValidateNested } from "class-validator";

class ChatPartDto {
    @IsNotEmpty()
    @IsString()
    text: string
}

class HistoryDto {
    @IsIn(['user', 'model'])
    role: 'user' | 'model'

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ChatPartDto)
    parts: ChatPartDto[]
}

export class ChatDto {

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => HistoryDto)
    history: HistoryDto[]

    @IsNotEmpty()
    @IsString()
    message: string
}