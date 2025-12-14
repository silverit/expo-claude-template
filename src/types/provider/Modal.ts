import React from 'react';

export interface TypeModalService {
  visible: boolean;
  show: () => void;
  hide: () => void;
  addDOM: (render: any) => void;
  removeDOM: (delay?: number) => void;
  [key: string]: any;
}

export interface AppModalContext {
  modalService: TypeModalService;
  [key: string]: any;
}
export interface AppModalProps {
  children: React.ReactNode;
  [key: string]: any;
}
