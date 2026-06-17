import { HttpInterceptorFn } from '@angular/common/http';
import { realworldApiBase } from '../config/from-env.generated';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const apiReq = req.clone({ url: `${realworldApiBase}${req.url}` });
  return next(apiReq);
};
