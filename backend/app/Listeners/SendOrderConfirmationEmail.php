<?php

namespace App\Listeners;

use App\Events\OrderCreated;
use App\Jobs\SendOrderConfirmationJob;

class SendOrderConfirmationEmail
{
    /**
     * Handle the event.
     */
    public function handle(OrderCreated $event): void
    {
        // Dispatch job to queue
        SendOrderConfirmationJob::dispatch($event->order);
    }
}
