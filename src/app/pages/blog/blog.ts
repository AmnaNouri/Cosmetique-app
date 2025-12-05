import { Component, OnInit } from '@angular/core';
import { BlogService } from '../../core/services/blog';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

interface Article {
  id: number;
  title: string;
  summary: string;
  content: string;
  image: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
  imports: [CommonModule, RouterModule, HttpClientModule]
})
export class BlogComponent implements OnInit {
  articles: Article[] = [];

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.blogService.getArticles().subscribe(data => {
      this.articles = data;
    });
  }
}
