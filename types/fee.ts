import { ObjectId } from 'mongodb';

export interface Fee {
  _id?: string | ObjectId;
  name: string;
  department: string;
  level: string;
  price: number;
}
