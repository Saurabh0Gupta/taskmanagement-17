import { Routes } from '@angular/router';
import { HeaderComponent } from './modules/header/header.component';
import { AddTaskComponent } from './modules/add-task/add-task.component';
import { UpdateTaskComponent } from './modules/update-task/update-task.component';
import { ViewTaskComponent } from './modules/view-task/view-task.component';
import { HomeComponent } from './modules/home/home.component';

export const routes: Routes = [
    {path: '', redirectTo: 'Home', pathMatch: 'full' },
    {path: 'Home', component: HomeComponent, pathMatch: 'full' },
    {path: 'addTask', component:AddTaskComponent},
    {path: 'updateTask/:id', component:UpdateTaskComponent},
    {path: 'viewTask', component:ViewTaskComponent},
    // {path: 'deleted', redirectTo: 'viewTask', pathMatch: 'full'},
];

