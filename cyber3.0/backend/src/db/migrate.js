'use strict';
const db = require('./index');

async function migrate() {
  // Users
  await db.schema.createTableIfNotExists('users', t => {
    t.increments('id').primary();
    t.string('full_name', 200).notNullable();
    t.string('email', 254).notNullable().unique();
    t.string('password_hash', 255).notNullable();
    t.enu('role', ['learner', 'instructor', 'admin']).defaultTo('learner').notNullable();
    t.boolean('is_active').defaultTo(true).notNullable();
    t.boolean('email_verified').defaultTo(false).notNullable();
    t.string('email_verification_token', 255).nullable();
    t.string('password_reset_token', 255).nullable();
    t.timestamp('password_reset_expires').nullable();
    t.string('organization', 200).nullable();
    t.text('bio').nullable();
    t.timestamps(true, true);
  });

  // Refresh tokens
  await db.schema.createTableIfNotExists('refresh_tokens', t => {
    t.increments('id').primary();
    t.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    t.string('token_hash', 255).notNullable().unique();
    t.string('device_hint', 255).nullable();
    t.timestamp('expires_at').notNullable();
    t.timestamps(true, true);
  });

  // Courses
  await db.schema.createTableIfNotExists('courses', t => {
    t.increments('id').primary();
    t.string('title', 300).notNullable();
    t.string('slug', 300).notNullable().unique();
    t.text('description').notNullable();
    t.text('long_description').nullable();
    t.string('level', 50).defaultTo('Beginner').notNullable();
    t.string('duration_hours', 20).nullable();
    t.string('category', 100).nullable();
    t.boolean('is_published').defaultTo(false).notNullable();
    t.boolean('is_free').defaultTo(false).notNullable();
    t.decimal('price', 10, 2).defaultTo(0);
    t.timestamps(true, true);
  });

  // Modules
  await db.schema.createTableIfNotExists('modules', t => {
    t.increments('id').primary();
    t.integer('course_id').notNullable().references('id').inTable('courses').onDelete('CASCADE');
    t.string('title', 300).notNullable();
    t.text('description').nullable();
    t.integer('position').defaultTo(0).notNullable();
    t.timestamps(true, true);
  });

  // Lessons
  await db.schema.createTableIfNotExists('lessons', t => {
    t.increments('id').primary();
    t.integer('module_id').notNullable().references('id').inTable('modules').onDelete('CASCADE');
    t.string('title', 300).notNullable();
    t.text('content').notNullable();
    t.integer('position').defaultTo(0).notNullable();
    t.integer('duration_minutes').defaultTo(10).notNullable();
    t.timestamps(true, true);
  });

  // Quiz questions
  await db.schema.createTableIfNotExists('quiz_questions', t => {
    t.increments('id').primary();
    t.integer('module_id').notNullable().references('id').inTable('modules').onDelete('CASCADE');
    t.text('question').notNullable();
    t.jsonb('options').notNullable(); // array of strings
    t.integer('correct_index').notNullable();
    t.text('rationale').nullable();
    t.integer('position').defaultTo(0).notNullable();
    t.timestamps(true, true);
  });

  // Enrollments
  await db.schema.createTableIfNotExists('enrollments', t => {
    t.increments('id').primary();
    t.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    t.integer('course_id').notNullable().references('id').inTable('courses').onDelete('CASCADE');
    t.timestamp('enrolled_at').defaultTo(db.fn.now()).notNullable();
    t.timestamp('completed_at').nullable();
    t.unique(['user_id', 'course_id']);
    t.timestamps(true, true);
  });

  // Lesson completions
  await db.schema.createTableIfNotExists('lesson_completions', t => {
    t.increments('id').primary();
    t.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    t.integer('lesson_id').notNullable().references('id').inTable('lessons').onDelete('CASCADE');
    t.timestamp('completed_at').defaultTo(db.fn.now()).notNullable();
    t.unique(['user_id', 'lesson_id']);
    t.timestamps(true, true);
  });

  // Quiz attempts
  await db.schema.createTableIfNotExists('quiz_attempts', t => {
    t.increments('id').primary();
    t.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    t.integer('module_id').notNullable().references('id').inTable('modules').onDelete('CASCADE');
    t.jsonb('answers').notNullable();
    t.integer('score').notNullable();
    t.integer('total').notNullable();
    t.boolean('passed').defaultTo(false).notNullable();
    t.timestamp('attempted_at').defaultTo(db.fn.now()).notNullable();
    t.timestamps(true, true);
  });

  // Capstone submissions
  await db.schema.createTableIfNotExists('capstone_submissions', t => {
    t.increments('id').primary();
    t.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    t.integer('module_id').notNullable().references('id').inTable('modules').onDelete('CASCADE');
    t.text('content').notNullable();
    t.enu('status', ['submitted', 'reviewed']).defaultTo('submitted').notNullable();
    t.text('feedback').nullable();
    t.timestamps(true, true);
  });

  // Certificates
  await db.schema.createTableIfNotExists('certificates', t => {
    t.increments('id').primary();
    t.integer('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    t.integer('course_id').notNullable().references('id').inTable('courses').onDelete('CASCADE');
    t.string('certificate_id', 64).notNullable().unique(); // UUID for verification
    t.timestamp('issued_at').defaultTo(db.fn.now()).notNullable();
    t.unique(['user_id', 'course_id']);
    t.timestamps(true, true);
  });

  // Audit logs
  await db.schema.createTableIfNotExists('audit_logs', t => {
    t.increments('id').primary();
    t.integer('user_id').nullable().references('id').inTable('users').onDelete('SET NULL');
    t.string('action', 100).notNullable();
    t.string('ip_address', 45).nullable();
    t.text('details').nullable();
    t.timestamp('created_at').defaultTo(db.fn.now()).notNullable();
  });

  // Indexes
  await db.raw('CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)');
  await db.raw('CREATE INDEX IF NOT EXISTS idx_enrollments_user ON enrollments(user_id)');
  await db.raw('CREATE INDEX IF NOT EXISTS idx_enrollments_course ON enrollments(course_id)');
  await db.raw('CREATE INDEX IF NOT EXISTS idx_lesson_completions_user ON lesson_completions(user_id)');
  await db.raw('CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_id)');
  await db.raw('CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC)');
  await db.raw('CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user ON refresh_tokens(user_id)');

  console.log('Migrations complete.');
  process.exit(0);
}

migrate().catch(err => { console.error(err); process.exit(1); });
