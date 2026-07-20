interface ResponseData<T> {
    code: number;
    message: string;
    data: T;
  }

  interface Paginate<T> {
    next: boolean;
    prev: boolean;
    pageNum: number;
    pageSize: number;
    pages: number;
    total: number;
    result: T;
  }

  interface Page {
    pageNum?: number;
    pageSize?: number;
  }