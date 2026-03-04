
import React from 'react';
import { Target, Brain, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { Module, Testimonial, VideoSample, Achievement } from './types';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 1, title: "Delta (Delegado) PCBA" },
  { id: 2, title: "Investigador PCPE" },
  { id: 3, title: "Agente PPBA" },
  { id: 4, title: "Soldado PMBA" },
  { id: 5, title: "Analista TJBA" },
  { id: 6, title: "Aprovado na OAB" }
];

export const MODULES: Module[] = [
  {
    id: 1,
    title: "Mentoria de Planejamento",
    description: "Aprenda a organizar seu cronograma mesmo com pouco tempo. Estratégia pura de guerra.",
    icon: "Target"
  },
  {
    id: 2,
    title: "Disciplinas Jurídicas",
    description: "Foco total em Direito Penal, Processual Penal e Constitucional para carreiras policiais.",
    icon: "ShieldCheck"
  },
  {
    id: 3,
    title: "Resolução de Questões",
    description: "Domine o estudo reverso. Aprenda o que o Cebraspe e FGV realmente cobram.",
    icon: "ClipboardCheck"
  },
  {
    id: 4,
    title: "Preparação Mental",
    description: "Estilo de vida de concurseiro. Como manter a disciplina inabalável até a posse.",
    icon: "Brain"
  }
];

export const VIDEOS: VideoSample[] = [
  { 
    id: "V49YO1Z2O-w", 
    title: "O Grito de Guerra: A Mentalidade dos Aprovados", 
    thumbnail: "https://img.youtube.com/vi/V49YO1Z2O-w/maxresdefault.jpg" 
  },
  { 
    id: "_uK3dMwg4Dg", 
    title: "Mentoria Projeto Selva: Por Onde Começar", 
    thumbnail: "https://img.youtube.com/vi/_uK3dMwg4Dg/maxresdefault.jpg" 
  },
  { 
    id: "ERN5p5kV9FE", 
    title: "Estratégia de Guerra para Concursos", 
    thumbnail: "https://img.youtube.com/vi/ERN5p5kV9FE/maxresdefault.jpg" 
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ricardo Silva",
    achievement: "Aprovado PCBA",
    quote: "O método do Kim mudou minha forma de ver as questões. A estratégia de estudo reverso foi o divisor de águas.",
    avatar: "https://i.pravatar.cc/150?u=ricardo"
  },
  {
    id: 2,
    name: "Ana Oliveira",
    achievement: "Aprovada PMBA",
    quote: "Conciliar trabalho e estudos parecia impossível até a mentoria de planejamento. Gratidão!",
    avatar: "https://i.pravatar.cc/150?u=ana"
  },
  {
    id: 3,
    name: "Marcos Souza",
    achievement: "Aprovado PPBA",
    quote: "As aulas de legislação extravagante são as melhores. Kim vai direto ao ponto, sem enrolação.",
    avatar: "https://i.pravatar.cc/150?u=marcos"
  }
];
