import { Injectable, NotFoundException } from '@nestjs/common';
import { error } from 'console';
import { UserDto } from './dto/user.dto';


//in the service, we right a business logic
@Injectable() //means we can use this at other part of app also
export class UserService {

    public users = [
        {
            id: 1,
            name: 'kamlesh',
            type: 'normal'
        },
        {
            id: 2,
            name: 'vinita',
            type: 'celebrity'
        }
    ]

    getAllUser() {
        return this.users;
    }

    getUser(id: number) {
        const user = this.users.find((user) => user.id === id);
        if (!user) {
            throw new error('user not found');
        }
        return user;
    }

    addUser(user: UserDto) {
        const id = Date.now();
        this.users.push({
            id,
            ...user
        });

        return this.getUser(id);
    }

    updateUser(id: number, updatedData: any) {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }

        this.users[userIndex] = { ...this.users[userIndex], ...updatedData };
        return { message: 'User updated successfully', user: this.users[userIndex] };
    }

    deleteUser(id: number) {
        const userIndex = this.users.findIndex(user => user.id === id);
        if (userIndex === -1) {
            throw new NotFoundException(`User with ID ${id} not found`);
        }
        const deletedUser = this.users.splice(userIndex, 1);
        return { message: 'User deleted successfully', deletedUser };
    }

}
