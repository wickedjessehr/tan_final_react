<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OrderStatusUpdated extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Order $order)
    {
    }

public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Order Status Updated: #' . $this->order->order_number,
            to: $this->order->email,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.order-status-updated',
            with: [
                'order' => $this->order->load('items'),
                'status' => $this->order->status,
            ],
        );
    }

    public function attachments(): array
    {
        return [];
    }
}

