import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as xml2js from 'xml2js';

@Injectable()
export class XmlParserMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        if (req.headers['content-type'] === 'application/atom+xml') {
            let data = '';
            req.setEncoding('utf8');
            req.on('data', (chunk) => {
                data += chunk;
            });
            req.on('end', () => {
                xml2js.parseString(data, (err, result) => {
                    if (err) {
                        next(err);
                    } else {
                        req.body = result;
                        next();
                    }
                });
            });
        } else {
            next();
        }
    }
}
