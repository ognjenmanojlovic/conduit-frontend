import { Injectable } from "@angular/core";
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
} from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class ApiInterceptor implements HttpInterceptor {
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const hostname = window.location.hostname;

    const API_BASE_URL = `http://${hostname}:8000/api`;

    const apiReq = req.clone({
      url: `${API_BASE_URL}${req.url}`,
    });

    return next.handle(apiReq);
  }
}


