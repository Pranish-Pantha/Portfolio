import type { ImageMetadata } from 'astro';
import benchviz from '../assets/benchviz.png';

export interface Project {
  name: string;
  summary: string;
  description: string;
  tags: string[];
  href: string;
  image: ImageMetadata;
  imageAlt: string;
}

// Add a project by appending an entry here (put its screenshot in src/assets/).
export const projects: Project[] = [
  {
    name: 'Benchviz',
    summary: 'Go benchmarking tool + visualizer',
    description:
      'A Go module that automates performance benchmarking and turns the results into interactive charts with Apache ECharts. Ships with a worked example comparing sequential and parallel sorting algorithms.',
    tags: ['Go', 'Generics', 'Concurrency', 'Apache ECharts'],
    href: 'https://github.com/Pranish-Pantha/benchviz',
    image: benchviz,
    imageAlt:
      'Line chart from Benchviz comparing MergeSort, HeapSort, QuickSort and their parallel variants in Go: run time in milliseconds against number of elements, from 50,000 to 1,000,000.',
  },
];
