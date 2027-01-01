"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Resumen } from "@/server/resumen";

const COLORES = ["#e5177e", "#3ee6a8", "#16181d", "#ff4fa6", "#0b8f63"];

function Tarjeta({ titulo, texto, children, className = "" }: { titulo: string; texto: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`flex min-w-0 flex-col rounded-2xl border border-grafito/10 bg-white p-5 shadow-sm ${className}`}>
      <h2 className="font-titulo text-lg font-extrabold">{titulo}</h2>
      <p className="mb-3 text-sm text-grafito/70">{texto}</p>
      <div className="min-h-0 flex-1">{children}</div>
    </section>
  );
}

const formatoDia = (d: string) => `${d.slice(8, 10)}/${d.slice(5, 7)}`;

export function GraficosInicio({ resumen }: { resumen: Resumen }) {
  const total = resumen.sistemas.reduce((s, x) => s + x.n, 0) || 1;
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Tarjeta titulo="Escaneos por día" texto="Los últimos 30 días, de todos tus códigos." className="lg:col-span-2">
        <div className="h-full min-h-72" role="img" aria-label="Gráfico de área con los escaneos de los últimos 30 días">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={resumen.serie} margin={{ left: -18, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="relleno" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e5177e" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#3ee6a8" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#16181d1a" />
              <XAxis dataKey="dia" tickFormatter={formatoDia} tick={{ fontSize: 12 }} interval={4} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip labelFormatter={(d) => formatoDia(String(d))} formatter={(v) => [`${v} escaneos`, ""]} />
              <Area type="monotone" dataKey="n" stroke="#e5177e" strokeWidth={3} fill="url(#relleno)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Tarjeta>
      <Tarjeta titulo="Sistema del celular" texto="Quién escanea tus códigos.">
        <div className="h-44" role="img" aria-label="Gráfico circular por sistema operativo">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={resumen.sistemas} dataKey="n" nameKey="nombre" innerRadius={42} outerRadius={70} paddingAngle={3}>
                {resumen.sistemas.map((_, i) => <Cell key={i} fill={COLORES[i % COLORES.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => [`${v} escaneos`, ""]} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="mt-2 space-y-1 text-sm">
          {resumen.sistemas.map((s, i) => (
            <li key={s.nombre} className="flex items-center justify-center gap-2"><span className="size-3 rounded-sm" style={{ background: COLORES[i % COLORES.length] }} /> {s.nombre} <b>{Math.round((s.n / total) * 100)}%</b></li>
          ))}
        </ul>
      </Tarjeta>
      <Tarjeta titulo="Ciudades" texto="De dónde vienen los escaneos." className="lg:col-span-1">
        <div className="h-56" role="img" aria-label="Gráfico de barras por ciudad">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={resumen.ciudades} layout="vertical" margin={{ left: 20, right: 12 }}>
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="nombre" width={110} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => [`${v} escaneos`, ""]} />
              <Bar dataKey="n" radius={6} fill="#3ee6a8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Tarjeta>
      <Tarjeta titulo="Códigos más escaneados" texto="Los seis primeros del mes." className="lg:col-span-2">
        <ol className="space-y-2.5">
          {resumen.top.map((c, i) => (
            <li key={c.id} className="flex items-center gap-3 text-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-fucsia font-extrabold text-white">{i + 1}</span>
              <span className="min-w-0 flex-1 truncate font-bold">{c.nombre}</span>
              <span className="hidden h-2.5 w-40 overflow-hidden rounded-full bg-grafito/8 sm:block"><span className="block h-full rounded-full bg-linear-to-r from-fucsia to-menta" style={{ width: `${(c.n / resumen.top[0].n) * 100}%` }} /></span>
              <b className="w-16 text-right">{c.n.toLocaleString("es-BO")}</b>
            </li>
          ))}
        </ol>
      </Tarjeta>
    </div>
  );
}
