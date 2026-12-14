<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('student')->after('email'); // cupt_admin | uni_admin | student
            $table->string('university_abbr')->nullable()->after('role');
            $table->string('passport_no')->nullable()->after('university_abbr');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'university_abbr', 'passport_no']);
        });
    }
};
