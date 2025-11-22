import {Ratelimit} from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

import dotenv from 'dotenv';
dotenv.config();

const ratelimi = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(10, '10 s'), // 10 requests per 10 seconds

});
// const redis = new Redis({

export default ratelimi;