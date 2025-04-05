export interface User {
  _id?: string;
  password: string;
  matricNo: string;
  name: string;
  level: number;
  paidFees: string[];
  department: string;
}
