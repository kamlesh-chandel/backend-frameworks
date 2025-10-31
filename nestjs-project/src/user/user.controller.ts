import { Body, Controller , Delete, Get, NotFoundException, Param, ParseIntPipe, Post, Put, UseGuards, ValidationPipe} from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';
import { FirewallGuard } from 'src/firewall/firewall.guard';

//run - npm run start:dev
@Controller('user')  //it will set path to /user
export class UserController {
    //dependencies injection 
    constructor(private readonly userService: UserService) {}

    @Get()
    getAllUsers(){
        return this.userService.getAllUser();
    }
    
    @Get(':id') //it will update path from /user to /user/:id
    getUser(@Param('id', ParseIntPipe) id: number){ //@param will take the parameter from url 
        //parseintpipe will convert the payload(id) to integer
        try {
            return this.userService.getUser(id);  //param is always string but id is number , we have to typecast it by adding +
        } catch (error) {
            throw new NotFoundException(error.message);
        }
    }

    @Post()
    @UseGuards(FirewallGuard) //userGuards is used to use the guard 
    addUser(@Body(new ValidationPipe()) user: UserDto){
        //new ValidationPipe will tells func that Body needs to validate, go to dto 
        return this.userService.addUser(user);
    }
    
    @Put(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatedData: any
  ) {
    return this.userService.updateUser(id, updatedData);
  }

    @Delete(':id')
    deleteUser(@Param('id', ParseIntPipe) id: number){
        return this.userService.deleteUser(id);  //param is always string but id is number , we have to typecast it by adding +
    }
}

/*
get (/user) - return all user
get (user:id) - return one user
post (/user)
*/
