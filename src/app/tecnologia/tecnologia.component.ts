import { Component } from '@angular/core';

@Component({
  selector: 'app-tecnologia',
  standalone: true,
  imports: [],
  templateUrl: './tecnologia.component.html',
  styleUrl: './tecnologia.component.css'
})
export class TecnologiaComponent {
  trackByNombre(index: number, tech: any) {
    return tech.nombre;
  }
  tecnologias = [
    { nombre: 'Nestjs', img: 'nestjs.png' },
    { nombre: 'Angular', img: 'angular.png' },
    { nombre: 'JavaScript', img: 'javascript.png' },
    { nombre: 'Nodejs', img: 'nodejs.png' },
    { nombre: 'mongodb', img: 'mongodb.png' },
    { nombre: 'Git', img: 'git.png' },
    { nombre: 'Docker', img: 'docker.png' },
    { nombre: 'PostgresSQL', img: 'postgressql.png' }
  ];

  tecnologiasPublicUrl = [
    { nombre: 'Nestjs', img: 'https://cdn.svglogos.dev/logos/nestjs.svg' },
    { nombre: 'Angular', img: 'https://cdn.svglogos.dev/logos/angular-icon.svg' },
    { nombre: 'JavaScript', img: 'https://cdn.svglogos.dev/logos/javascript.svg' },
    { nombre: 'Nodejs', img: 'https://cdn.svglogos.dev/logos/nodejs-icon.svg' },
    { nombre: 'mongodb', img: 'https://cdn.svglogos.dev/logos/mongodb-icon.svg' },
    { nombre: 'Git', img: 'https://cdn.svglogos.dev/logos/git-icon.svg' },
    { nombre: 'Docker', img: 'https://cdn.svglogos.dev/logos/docker-icon.svg' },
    { nombre: 'PostgresSQL', img: 'https://cdn.svglogos.dev/logos/postgresql.svg' },
    { nombre: 'Postman', img: 'https://cdn.svglogos.dev/logos/postgresql.svg' }
  ];

}
