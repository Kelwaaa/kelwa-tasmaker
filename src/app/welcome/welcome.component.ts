// src/app/welcome/welcome.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent {
  features = [
    {
      icon: '🧠',
      title: 'AI-Powered Task Optimization',
      description: 'Our intelligent system analyzes your tasks and suggests the most efficient way to complete them'
    },
    {
      icon: '📊',
      title: 'Smart Prioritization',
      description: 'Automatically sorts your tasks based on importance, deadlines, and your work patterns'
    },
    {
      icon: '⏰',
      title: 'Time Estimation',
      description: 'Get accurate time estimates for tasks based on similar completed activities'
    },
    {
      icon: '🔄',
      title: 'Adaptive Learning',
      description: 'The more you use TaskMaker, the better it understands your work style'
    }
  ];

  testimonials = [
    {
      quote: "TaskMaker reduced my daily planning time by 60% while helping me accomplish more!",
      author: "Sarah K., Project Manager",
      company: "TechSolutions Inc."
    },
    {
      quote: "The AI suggestions are surprisingly accurate - it's like having a personal productivity coach.",
      author: "Michael T., Freelance Developer",
      company: ""
    }
  ];
}