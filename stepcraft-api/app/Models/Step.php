<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Step extends Model
{
    protected $fillable = ['guide_id', 'order', 'selector', 'content'];

    public function guide(): BelongsTo
    {
        return $this->belongsTo(Guide::class);
    }
}
