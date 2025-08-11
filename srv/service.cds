using { upskill as db } from '../db/data-model';

service UpskillService {
  entity Users as projection on db.Users;
  entity Admin as projection on db.Admin;
}
