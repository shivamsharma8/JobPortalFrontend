import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./core/layout/app-shell/app-shell.component').then((m) => m.AppShellComponent),
		children: [
			{
				path: '',
				pathMatch: 'full',
				redirectTo: 'candidate/dashboard'
			},
			{
				path: 'candidate/dashboard',
				loadComponent: () =>
					import('./features/candidate/dashboard/dashboard.component').then((m) => m.DashboardComponent),
				title: 'Candidate Dashboard | HireConnect'
			},
			{
				path: 'recruiter/dashboard',
				loadComponent: () =>
					import('./features/recruiter/dashboard/dashboard.component').then((m) => m.DashboardComponent),
				title: 'Recruiter Dashboard | HireConnect'
			},
			{
				path: 'admin/dashboard',
				loadComponent: () =>
					import('./features/admin/dashboard/dashboard.component').then((m) => m.DashboardComponent),
				title: 'Admin Dashboard | HireConnect'
			}
		]
	},
	{
		path: 'login',
		loadComponent: () =>
			import('./features/auth/login/login.component').then((m) => m.LoginComponent),
		title: 'Sign In | HireConnect'
	},
	{
		path: 'register',
		loadComponent: () =>
			import('./features/auth/register/register.component').then((m) => m.RegisterComponent),
		title: 'Create Account | HireConnect'
	},
	{
		path: '**',
		redirectTo: ''
	}
];
