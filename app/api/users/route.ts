import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const db = getDb();
    const users = db.prepare('SELECT * FROM users ORDER BY createdAt DESC').all();
    return NextResponse.json({ users });
  } catch (error) {
    console.error('GET /users error:', error);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email } = body;

    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }
    if (!email || typeof email !== 'string' || email.trim().length === 0) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    const db = getDb();
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email.trim().toLowerCase());
    if (existing) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 409 });
    }

    const stmt = db.prepare('INSERT INTO users (name, email, createdAt) VALUES (?, ?, ?)');
    const result = stmt.run(name.trim(), email.trim().toLowerCase(), new Date().toISOString());
    const newUser = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    return NextResponse.json({ user: newUser }, { status: 201 });
  } catch (error) {
    console.error('POST /users error:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
