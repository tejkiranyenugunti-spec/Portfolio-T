import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('multipart/form-data')) {
      return NextResponse.json(
        { error: 'Send a PDF file using multipart/form-data with field "file".' },
        { status: 400 }
      );
    }
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    if (!file) {
      return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
    }
    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const publicDir = path.join(process.cwd(), 'public');
    const resumePath = path.join(publicDir, 'resume.pdf');
    await mkdir(publicDir, { recursive: true });
    await writeFile(resumePath, buffer);

    return NextResponse.json({ ok: true, message: 'Resume uploaded. Visitors can download it at /resume.pdf' });
  } catch (e) {
    console.error('Upload resume error:', e);
    const message = e instanceof Error ? e.message : 'Upload failed.';
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
