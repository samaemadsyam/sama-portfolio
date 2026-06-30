// import { Injectable } from '@angular/core';
// import { Project, Skill, Experience, Education, SocialLink } from '../models/portfolio.model';

// @Injectable({ providedIn: 'root' })
// export class PortfolioService {

//   getProfile() {
//     return {
//       name: 'Sama Emad',
//       title: 'Frontend & Mobile Developer',
//       subtitle: 'Angular · Flutter · TypeScript',
//       email: 'emadsama03@gmail.com',
//       phone: '01060465845',
//       location: 'El-Obour, Al-Qaliubia, Egypt',
//       gpa: '3.85',
//       linkedin: 'https://www.linkedin.com/in/sama-emad-7409492a6/',
//       github: 'https://github.com/samaemadsyam',
//       summary: `Motivated Junior Information Systems student with a GPA of 3.85 and a strong foundation in C++, Dart, JavaScript, and TypeScript — with advanced expertise in Angular and Flutter. Experienced in building real-world applications, responsive web design, and integrating REST APIs. Completed summer training at ITI – Minya Branch. Quick learner, passionate about improving programming skills and contributing to dynamic development teams in both web and mobile development.`,
//       availableForWork: true
//     };
//   }

//   getProjects(): Project[] {
//     return [{
//         id: 'crud-product-management',
//         title: 'Product Management CRUD App',
//         category: 'web',
//         description: 'Responsive CRUD system to manage products with auto-calculated totals and search functionality.',
//         longDescription: 'A fully responsive product management system built with vanilla JavaScript. Features include LocalStorage-based persistence, real-time search, automatic total calculation, and full CRUD operations (Create, Read, Update, Delete). Designed with clean UI/UX principles and mobile-first approach.',
//         technologies: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
//         liveUrl: 'https://samaemadsyam.github.io/CRUD/',
//         imageGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//         featured: true
//       },
//       {
//         id: 'library-website',
//         title: 'Library Website',
//         category: 'web',
//         description: 'A clean and simple front-end library website showcasing HTML fundamentals.',
//         longDescription: 'A front-end library website project demonstrating semantic HTML structure, accessibility best practices, and responsive layout. The project showcases book listings, category navigation, and a clean reading-focused design.',
//         technologies: ['HTML5', 'CSS3'],
//         liveUrl: 'https://library-one-theta.vercel.app/login',
//         imageGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
//         featured: false
//       },
//       {
//         id: 'coffee-website',
//         title: 'Coffee Website',
//         category: 'web',
//         description: 'Static website for coffee products with warm, inviting UI/UX design.',
//         longDescription: 'A visually appealing static website for a coffee brand. Features product showcasing, menu sections, and a warm color palette designed to evoke the ambiance of a premium coffee shop. Demonstrates CSS layout techniques and visual design skills.',
//         technologies: ['HTML5', 'CSS3'],
//         liveUrl: 'https://samaemadsyam.github.io/coffee/',
//         imageGradient: 'linear-gradient(135deg, #6b4226 0%, #c8a97e 100%)',
//         featured: false
//       },
//       {
//         id: 'animal-website',
//         title: 'Animal Website',
//         category: 'web',
//         description: 'Front-end project styled with advanced CSS, focusing on layout and creative design.',
//         longDescription: 'A creative front-end project that demonstrates advanced CSS techniques including Flexbox, Grid, animations, and custom styling. The project focuses on layout composition, visual hierarchy, and interactive design elements.',
//         technologies: ['HTML5', 'CSS3'],
//         liveUrl: 'https://samaemadsyam.github.io/animal/',
//         imageGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
//         featured: false
//       },
//       {
//         id: 'mercedes-angular',
//         title: 'Mercedes Angular App',
//         category: 'web',
//         description: 'Advanced Angular application inspired by Mercedes-Benz website with component-based architecture.',
//         longDescription: 'A sophisticated Angular web application built using Angular CLI, TypeScript, HTML, and SCSS. Demonstrates advanced component-based architecture with lazy-loaded routes, reusable UI components, Angular directives and pipes, and fully responsive design inspired by the Mercedes-Benz brand aesthetic.',
//         technologies: ['Angular', 'TypeScript', 'HTML5', 'SCSS', 'Angular CLI'],
//         liveUrl: 'https://mercedes-hix2.vercel.app/login',
//         imageGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
//         featured: true
//       },
//       {
//         id: 'shopsmart-flutter',
//         title: 'ShopSmart',
//         category: 'mobile',
//         description: 'Flutter application for smart shopping list management with GitHub version control.',
//         longDescription: 'A feature-rich Flutter shopping management application that helps users organize their purchases. Built with Dart and Flutter, it leverages state management, local storage, and a clean Material Design UI. Includes list organization, item categorization, and real-time updates.',
//         technologies: ['Flutter', 'Dart', 'Git'],
//         githubUrl: 'https://github.com/samaemadsyam/ShopSmart',
//         imageGradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
//         featured: true
//       },
//       {
//         id: 'notes-app-flutter',
//         title: 'Notes App',
//         category: 'mobile',
//         description: 'Flutter notes application supporting full CRUD: add, edit, and delete operations.',
//         longDescription: 'A clean and intuitive notes application built with Flutter and Dart. Supports full CRUD operations — users can create, read, update, and delete notes with a smooth, animated UI. Features search functionality, color-coded notes, and local persistence.',
//         technologies: ['Flutter', 'Dart'],
//         githubUrl: 'https://github.com/samaemadsyam/notes',
//         imageGradient: 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)',
//         featured: false
//       },
//       {
//         id: 'mymovielist-flutter',
//         title: 'MyMovieList',
//         category: 'mobile',
//         description: 'Flutter app to browse, search, and manage your personalized favorite movies list.',
//         longDescription: 'A comprehensive movie management Flutter application allowing users to browse movies, search by title or genre, view detailed movie information, and maintain a personalized favorites list. Features a clean, cinema-inspired UI with smooth animations and REST API integration.',
//         technologies: ['Flutter', 'Dart', 'REST API'],
//         githubUrl: 'https://github.com/samaemadsyam/MyMovieList',
//         imageGradient: 'linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)',
//         featured: true
//       },
//       {
//         id: 'calorie-counter-cpp',
//         title: 'CalorieCounter',
//         category: 'desktop',
//         description: 'Desktop application to track calories and monitor daily diet and nutrition.',
//         longDescription: 'A C++ desktop application for tracking daily calorie intake and nutritional information. Features food database management, daily log tracking, nutritional goal setting, and progress visualization through console-based UI. Demonstrates strong OOP principles and data management in C++.',
//         technologies: ['C++', 'OOP'],
//         githubUrl: 'https://github.com/samaemadsyam/CalorieCounter',
//         imageGradient: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',
//         featured: false
//       },
//       {
//         id: 'blood-bank-cpp',
//         title: 'Blood Bank Management System',
//         category: 'desktop',
//         description: 'Desktop system to manage blood donations and match blood types in emergencies.',
//         longDescription: 'A critical healthcare desktop application built in C++ for managing blood bank operations. Features include donor registration and management, blood type matching algorithms, emergency request handling, inventory tracking, and donor history records. A real-world system demonstrating advanced C++ programming and data structures.',
//         technologies: ['C++', 'OOP', 'Data Structures'],
//         githubUrl: 'https://github.com/samaemadsyam/flutter_app',
//         imageGradient: 'linear-gradient(135deg, #e63946 0%, #c1121f 100%)',
//         featured: true
//       }
//     ];
//   }

//   getSkills(): Skill[] {
//     return [
//       { name: 'Angular', level: 92, category: 'frontend', icon: '🅰️' },
//       { name: 'TypeScript', level: 88, category: 'frontend', icon: '📘' },
//       { name: 'JavaScript', level: 85, category: 'frontend', icon: '🟨' },
//       { name: 'HTML5', level: 95, category: 'frontend', icon: '🌐' },
//       { name: 'CSS3 / SCSS', level: 90, category: 'frontend', icon: '🎨' },
//       { name: 'Responsive Design', level: 90, category: 'frontend', icon: '📱' },
//       { name: 'REST APIs', level: 82, category: 'frontend', icon: '🔗' },
//       { name: 'Flutter', level: 85, category: 'mobile', icon: '💙' },
//       { name: 'Dart', level: 83, category: 'mobile', icon: '🎯' },
//       { name: 'Firebase', level: 70, category: 'mobile', icon: '🔥' },
//       { name: 'C++', level: 80, category: 'language', icon: '⚙️' },
//       { name: 'Git & GitHub', level: 85, category: 'tools', icon: '🐙' },
//       { name: 'Angular CLI', level: 88, category: 'tools', icon: '🛠️' },
//       { name: 'Agile / Scrum', level: 72, category: 'tools', icon: '🔄' },
//       { name: 'SQL', level: 75, category: 'database', icon: '🗃️' }
//     ];
//   }

//   getExperiences(): Experience[] {
//     return [
//       {
//         id: 1,
//         role: 'Frontend & Mobile Development Trainee',
//         organization: 'ITI – Information Technology Institute (Minya Branch)',
//         period: 'Summer 2025',
//         type: 'training',
//         description: [
//           'Participated in hands-on workshops for building real-world applications.',
//           'Improved teamwork and project management skills in a professional environment.',
//           'Gained practical experience in front-end and mobile development workflows.',
//           'Collaborated with peers on collaborative coding exercises and mini-projects.'
//         ],
//         technologies: ['Angular', 'Flutter', 'TypeScript', 'Dart']
//       }
//     ];
//   }

//   getEducation(): Education {
//     return {
//       degree: 'Bachelor of Information Systems',
//       institution: 'High Valley Institute for Administrative Sciences',
//       location: 'Egypt',
//       period: '2022 – 2026',
//       gpa: '3.85 / 4.0',
//       status: 'Senior Student – Expected Graduation: 2026'
//     };
//   }

//   getSocialLinks(): SocialLink[] {
//     return [
//       { platform: 'GitHub', url: 'https://github.com/sama-emad', icon: 'github' },
//       { platform: 'LinkedIn', url: 'https://linkedin.com/in/sama-emad', icon: 'linkedin' },
//       { platform: 'Email', url: 'mailto:emadsama03@gmail.com', icon: 'email' }
//     ];
//   }

//   getProjectById(id: string): Project | undefined {
//     return this.getProjects().find(p => p.id === id);
//   }
// }
import { Injectable } from '@angular/core';
import { Project, Skill, Experience, Education, SocialLink } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {

  getProfile() {
    return {
      name: 'Sama Emad',
      title: 'Frontend & Mobile Developer',
      subtitle: 'Angular · Flutter · React Native',
      email: 'emadsama03@gmail.com',
      phone: '01060465845',
      location: 'El-Obour, Al-Qaliubia, Egypt',
      gpa: '3.89',
      linkedin: 'https://www.linkedin.com/in/sama-emad-7409492a6/',
      github: 'https://github.com/samaemadsyam',
      summary: `Final-year Information Systems student with a GPA of 3.89, specializing in Angular, Flutter, and React Native development. I build responsive web applications and cross-platform mobile apps with clean, maintainable code. Trained at ITI and passionate about creating seamless digital experiences.`,
      availableForWork: true
    };
  }

  getProjects(): Project[] {
    return [
      {
        id: 'crud-product-management',
        title: 'Product Management CRUD App',
        category: 'web',
        description: 'Responsive CRUD system to manage products with auto-calculated totals and search functionality.',
        longDescription: 'A fully responsive product management system built with vanilla JavaScript. Features include LocalStorage-based persistence, real-time search, automatic total calculation, and full CRUD operations (Create, Read, Update, Delete). Designed with clean UI/UX principles and mobile-first approach.',
        technologies: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
        githubUrl: 'https://github.com/samaemadsyam/CRUD',
        liveUrl: 'https://samaemadsyam.github.io/CRUD/',
        imageUrl: 'assets/images/crud.png',
        imageGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        featured: true
      },
      {
        id: 'library-website',
        title: 'Library Website',
        category: 'web',
        description: 'A clean and simple front-end library website showcasing HTML fundamentals.',
        longDescription: 'A front-end library website project demonstrating semantic HTML structure, accessibility best practices, and responsive layout. The project showcases book listings, category navigation, and a clean reading-focused design.',
        technologies: ['HTML5', 'CSS3'],
        githubUrl: 'https://github.com/samaemadsyam/library',
        liveUrl: 'https://library-one-theta.vercel.app/login',
        imageUrl: '/library-bokeh-university.webp',
        imageGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        featured: false
      },
      {
        id: 'coffee-website',
        title: 'Coffee Website',
        category: 'web',
        description: 'Static website for coffee products with warm, inviting UI/UX design.',
        longDescription: 'A visually appealing static website for a coffee brand. Features product showcasing, menu sections, and a warm color palette designed to evoke the ambiance of a premium coffee shop. Demonstrates CSS layout techniques and visual design skills.',
        technologies: ['HTML5', 'CSS3'],
        githubUrl: 'https://github.com/samaemadsyam/coffee',
        liveUrl: 'https://samaemadsyam.github.io/coffee/',
        imageUrl: 'assets/images/coffee.png',
        imageGradient: 'linear-gradient(135deg, #6b4226 0%, #c8a97e 100%)',
        featured: false
      },
      {
        id: 'animal-website',
        title: 'Animal Website',
        category: 'web',
        description: 'Front-end project styled with advanced CSS, focusing on layout and creative design.',
        longDescription: 'A creative front-end project that demonstrates advanced CSS techniques including Flexbox, Grid, animations, and custom styling. The project focuses on layout composition, visual hierarchy, and interactive design elements.',
        technologies: ['HTML5', 'CSS3'],
        githubUrl: 'https://github.com/samaemadsyam/animal',
        liveUrl: 'https://samaemadsyam.github.io/animal/',
        imageUrl: 'assets/images/animal.png',
        imageGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
        featured: false
      },
      {
        id: 'mercedes-angular',
        title: 'Mercedes Angular App',
        category: 'web',
        description: 'Advanced Angular application inspired by Mercedes-Benz website with component-based architecture.',
        longDescription: 'A sophisticated Angular web application built using Angular CLI, TypeScript, HTML, and SCSS. Demonstrates advanced component-based architecture with lazy-loaded routes, reusable UI components, Angular directives and pipes, and fully responsive design inspired by the Mercedes-Benz brand aesthetic.',
        technologies: ['Angular', 'TypeScript', 'HTML5', 'SCSS', 'Angular CLI'],
        githubUrl: 'https://github.com/samaemadsyam/mercedes',
        liveUrl: 'https://mercedes-hix2.vercel.app/login',
        imageUrl: 'assets/images/mercedes.png',
        imageGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        featured: true
      },
      {
        id: 'shopsmart-flutter',
        title: 'ShopSmart',
        category: 'mobile',
        description: 'Flutter application for smart shopping list management with GitHub version control.',
        longDescription: 'A feature-rich Flutter shopping management application that helps users organize their purchases. Built with Dart and Flutter, it leverages state management, local storage, and a clean Material Design UI. Includes list organization, item categorization, and real-time updates.',
        technologies: ['Flutter', 'Dart', 'Git'],
        githubUrl: 'https://github.com/samaemadsyam/ShopSmart',
        imageUrl: 'assets/images/shopsmart.png',
        imageGradient: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
        featured: true
      },
      {
        id: 'notes-app-flutter',
        title: 'Notes App',
        category: 'mobile',
        description: 'Flutter notes application supporting full CRUD: add, edit, and delete operations.',
        longDescription: 'A clean and intuitive notes application built with Flutter and Dart. Supports full CRUD operations — users can create, read, update, and delete notes with a smooth, animated UI. Features search functionality, color-coded notes, and local persistence.',
        technologies: ['Flutter', 'Dart'],
        githubUrl: 'https://github.com/samaemadsyam/notes',
        imageUrl: 'assets/images/notes.png',
        imageGradient: 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)',
        featured: false
      },
      {
        id: 'mymovielist-flutter',
        title: 'MyMovieList',
        category: 'mobile',
        description: 'Flutter app to browse, search, and manage your personalized favorite movies list.',
        longDescription: 'A comprehensive movie management Flutter application allowing users to browse movies, search by title or genre, view detailed movie information, and maintain a personalized favorites list. Features a clean, cinema-inspired UI with smooth animations and REST API integration.',
        technologies: ['Flutter', 'Dart', 'REST API'],
        githubUrl: 'https://github.com/samaemadsyam/MyMovieList',
        imageUrl: 'assets/images/mymovielist.png',
        imageGradient: 'linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)',
        featured: true
      },
      {
        id: 'calorie-counter-cpp',
        title: 'CalorieCounter',
        category: 'desktop',
        description: 'Desktop application to track calories and monitor daily diet and nutrition.',
        longDescription: 'A C++ desktop application for tracking daily calorie intake and nutritional information. Features food database management, daily log tracking, nutritional goal setting, and progress visualization through console-based UI. Demonstrates strong OOP principles and data management in C++.',
        technologies: ['C++', 'OOP'],
        githubUrl: 'https://github.com/samaemadsyam/CalorieCounter',
        imageUrl: 'assets/images/calorie.png',
        imageGradient: 'linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)',
        featured: false
      },
      {
        id: 'blood-bank-cpp',
        title: 'Blood Bank Management System',
        category: 'desktop',
        description: 'Desktop system to manage blood donations and match blood types in emergencies.',
        longDescription: 'A critical healthcare desktop application built in C++ for managing blood bank operations. Features include donor registration and management, blood type matching algorithms, emergency request handling, inventory tracking, and donor history records. A real-world system demonstrating advanced C++ programming and data structures.',
        technologies: ['C++', 'OOP', 'Data Structures'],
        githubUrl: 'https://github.com/samaemadsyam/flutter_app',
        imageUrl: 'assets/images/bloodbank.png',
        imageGradient: 'linear-gradient(135deg, #e63946 0%, #c1121f 100%)',
        featured: true
      }
    ];
  }

  getSkills(): Skill[] {
    return [
      { name: 'Angular', level: 92, category: 'frontend', icon: '🅰️' },
      { name: 'TypeScript', level: 88, category: 'frontend', icon: '📘' },
      { name: 'JavaScript', level: 85, category: 'frontend', icon: '🟨' },
      { name: 'HTML5', level: 95, category: 'frontend', icon: '🌐' },
      { name: 'CSS3 / SCSS', level: 90, category: 'frontend', icon: '🎨' },
      { name: 'Responsive Design', level: 90, category: 'frontend', icon: '📱' },
      { name: 'REST APIs', level: 82, category: 'frontend', icon: '🔗' },
      { name: 'Flutter', level: 85, category: 'mobile', icon: '💙' },
      { name: 'React Native', level: 75, category: 'mobile', icon: '⚛️' },
      { name: 'Dart', level: 83, category: 'mobile', icon: '🎯' },
      { name: 'Firebase', level: 70, category: 'mobile', icon: '🔥' },
      { name: 'C++', level: 80, category: 'language', icon: '⚙️' },
      { name: 'Git & GitHub', level: 85, category: 'tools', icon: '🐙' },
      { name: 'Angular CLI', level: 88, category: 'tools', icon: '🛠️' },
      { name: 'Agile / Scrum', level: 72, category: 'tools', icon: '🔄' },
      { name: 'SQL', level: 75, category: 'database', icon: '🗃️' }
    ];
  }

  getExperiences(): Experience[] {
    return [
      {
        id: 1,
        role: 'Frontend & Mobile Development Trainee',
        organization: 'ITI – Information Technology Institute (Minya Branch)',
        period: 'Summer 2025',
        type: 'training',
        description: [
          'Participated in hands-on workshops for building real-world applications.',
          'Improved teamwork and project management skills in a professional environment.',
          'Gained practical experience in front-end and mobile development workflows.',
          'Collaborated with peers on collaborative coding exercises and mini-projects.'
        ],
        technologies: ['Angular', 'Flutter', 'TypeScript', 'Dart']
      }
    ];
  }

  getEducation(): Education {
    return {
      degree: 'Bachelor of Information Systems',
      institution: 'High Valley Institute for Administrative Sciences',
      location: 'Egypt',
      period: '2022 – 2026',
      gpa: '3.89 / 4.0',
      status: 'Senior Student – Expected Graduation: 2026'
    };
  }

  getSocialLinks(): SocialLink[] {
    return [
      { platform: 'GitHub', url: 'https://github.com/samaemadsyam', icon: 'github' },
      { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/sama-emad-7409492a6/', icon: 'linkedin' },
      { platform: 'Email', url: 'mailto:emadsama03@gmail.com', icon: 'email' }
    ];
  }

  getProjectById(id: string): Project | undefined {
    return this.getProjects().find(p => p.id === id);
  }
}