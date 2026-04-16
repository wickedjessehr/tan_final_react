<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Redirect;
use Symfony\Component\HttpFoundation\Response;

class PreventAdminCart
{
    public function handle(Request $request, Closure $next): Response|RedirectResponse
    {
        if ($request->user()?->is_admin) {
            return Redirect::route('admin.orders.index')->with('info', 'Admins manage orders directly.');
        }

        return $next($request);
    }

    public function terminate(Request $request, Response $response): void
    {
        //
    }
}

