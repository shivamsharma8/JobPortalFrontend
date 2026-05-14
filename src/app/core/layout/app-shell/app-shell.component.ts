import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface ShellLink {
  label: string;
  path: string;
  description: string;
  exact?: boolean;
}

@Component({
  selector: 'app-app-shell',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.scss'
})
export class AppShellComponent {
  readonly shellLinks: ShellLink[] = [
    {
      label: 'Candidate workspace',
      path: '/candidate/dashboard',
      description: 'Track applications, interviews, and saved opportunities.',
      exact: true
    },
    {
      label: 'Recruiter desk',
      path: '/recruiter/dashboard',
      description: 'Review requisitions, screening, and interview flow.'
    },
    {
      label: 'Admin console',
      path: '/admin/dashboard',
      description: 'Monitor platform health, users, and moderation.'
    }
  ];

  readonly supportLinks: ShellLink[] = [
    {
      label: 'Sign in',
      path: '/login',
      description: 'Access your workspace securely.',
      exact: true
    },
    {
      label: 'Create account',
      path: '/register',
      description: 'Start a new hiring workspace.',
      exact: true
    }
  ];

  readonly highlights = [
    { value: '24h', label: 'Fast hiring cycles' },
    { value: '3 roles', label: 'One shared workspace' },
    { value: 'S3 ready', label: 'Static hosting path' }
  ];

  readonly currentYear = new Date().getFullYear();
}
