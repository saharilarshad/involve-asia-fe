export interface IResponse<T> {
  responseCode:number;
  responseMessage: string;
  responseObject:T;
}

export interface UIState {
  loading: boolean;
}