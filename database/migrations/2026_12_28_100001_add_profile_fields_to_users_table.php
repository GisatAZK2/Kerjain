<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('name')->nullable()->change();
            $table->string('timezone', 64)->default('UTC')->after('name');
            $table->string('theme', 16)->default('system')->after('timezone');
            $table->timestamp('onboarded_at')->nullable()->after('theme');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['timezone', 'theme', 'onboarded_at']);
            $table->string('name')->nullable(false)->change();
        });
    }
};
