import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class FirewallGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    return true; //means all can add the user

    //return false; //no one can add the user

    //const req = context.switchToHttp().getRequest(); //it will take the incoming request
    //return req.body.name === "kamlesh"; //agr name = kamlesh hoga tbhi user will be added
    
  }
}
