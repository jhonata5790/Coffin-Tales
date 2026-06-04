# Contos do Caixão — Esquema inicial do banco

Banco recomendado para o futuro: Supabase.

## projects
- id uuid primary key
- slug text unique not null
- title text not null
- category text
- short_description text
- full_description text
- cover_image text
- status text
- is_public boolean default true
- created_at timestamp
- updated_at timestamp

## characters
- id uuid primary key
- slug text unique not null
- name text not null
- universe text
- category text
- short_description text
- full_description text
- image text
- tags text[]
- is_public boolean default true
- created_at timestamp
- updated_at timestamp

## relics
- id uuid primary key
- slug text unique not null
- title text not null
- type text
- description text
- related_project text
- image text
- secret_level text default 'public'
- created_at timestamp
- updated_at timestamp

## texts
- id uuid primary key
- slug text unique not null
- title text not null
- type text
- content text
- allow_selection boolean default true
- created_at timestamp
- updated_at timestamp

## Diretriz de páginas
- page-protected: capa, início, vitrines, fichas visuais, páginas secretas.
- page-reading: contos, livros, documentos narrativos e textos longos.
- page-free: contato, formulários e áreas práticas.
