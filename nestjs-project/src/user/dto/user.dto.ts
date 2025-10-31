import {IsString, MinLength} from 'class-validator'

export class UserDto{
     
    @IsString()
    @MinLength(3) //will throw error if len of name<3
    name: string;
     
    @IsString()
    type: string;
}