import { ReactNode } from 'react';

export interface AppFormContext {
  // FormService: TypeFormService;
  [key: string]: any;
}
export interface AppFormProps {
  form: AppFormContext;
  children: ReactNode;
  [key: string]: any;
}
