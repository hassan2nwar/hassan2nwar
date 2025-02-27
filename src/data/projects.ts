export interface Project {
  image: string;
  title: string;
  description: string;
  technologies: string[];
  longDescription?: string;
  demoUrl?: string;
  githubUrl?: string;
  achievements?: string[];
}

export const projects: Project[] = [
  {
  image: 'https://img.freepik.com/premium-photo/understanding-complexity-human-brain-anatomy-exploring-regions-functions_578399-6191.jpg', 
  title: 'BraineeClassifier',
  description: 'A deep learning-based classification model designed for brain tumor detection and diagnosis.',
  technologies: ['Python', 'TensorFlow', 'Keras', 'flask', 'react'],
  longDescription: 'BraineeClassifier is an AI-powered model for brain tumor classification, leveraging deep learning techniques to detect and categorize different types of brain tumors from MRI scans. It utilizes CNN architectures trained on a labeled dataset to provide accurate and reliable predictions, assisting in medical diagnostics.',
  githubUrl: 'https://github.com/hassancodeanwar/BraineeClassifier',
  demoUrl: 'https://brainee-classifier-web.vercel.app/',
  achievements: [
    'Achieved high classification accuracy for brain tumor detection',
    'Implemented CNN-based architecture for medical imaging analysis',
    'Automated preprocessing and augmentation for improved model robustness',
    'Provides real-time predictions with a user-friendly interface'
  ]
},
  {
  image: 'https://d2zywfiolv4f83.cloudfront.net/img/blog/2012%2f6%2fSPA-ITA-Top(A).jpg',
  title: 'Euro 2012 Data Analysis',
  description: 'Analyzed the Euro 2012 dataset using Python and pandas to extract key insights on team performances.',
  technologies: ['Python', 'Pandas', 'ydata_profiling'],
  longDescription: 'This project analyzes the Euro 2012 dataset, focusing on extracting insights such as goal statistics, discipline records, and key performance metrics. The dataset includes team names, goals scored, shots on target, yellow and red cards received, and passing and shooting accuracy. The analysis covers general statistics, team performances, and key trends from the tournament.',
  githubUrl: 'https://github.com/hassancodeanwar/AI_Projects/tree/main/UEFA_EURO_2012_Analysis',
  achievements: [
    'Extracted key performance metrics from Euro 2012 teams',
    'Calculated discipline statistics such as average yellow cards per team',
    'Identified high-scoring teams with more than 6 goals',
    'Utilized pandas for efficient data manipulation'
  ]
},
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    title: 'Predictive Analytics System',
    description: 'Built an end-to-end machine learning pipeline for customer churn prediction with 92% accuracy.',
    technologies: ['Python', 'TensorFlow'],
    longDescription: 'Developed a comprehensive machine learning pipeline that analyzes customer behavior patterns to predict potential churn. The system processes historical customer data, identifies key indicators of churn, and provides actionable insights to the business team.',
    githubUrl: 'https://github.com/example/predictive-analytics',
    demoUrl: 'https://demo.example.com/predictive-analytics',
    achievements: [
      'Improved customer retention by 25%',
      'Reduced false positives by 35%',
      'Automated reporting system saving 10 hours per week',
      'Implemented real-time monitoring dashboard'
    ]
  },
  {
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
    title: 'Market Basket Analysis',
    description: 'Developed a recommendation system using association rule mining on retail data.',
    technologies: ['R', 'SQL'],
    longDescription: 'Created a sophisticated market basket analysis system that identifies product associations and generates personalized recommendations. The system analyzes millions of transactions to uncover hidden patterns in customer purchasing behavior.',
    githubUrl: 'https://github.com/example/market-basket',
    achievements: [
      'Increased cross-sell revenue by 15%',
      'Optimized inventory management',
      'Enhanced customer satisfaction scores'
    ]
  },
  {
    image: 'https://cdn.prod.website-files.com/63d9fc8cbe1160c2ab59759d/648c1f1e635c2778630a2de2_Sentimental-Analysis-02.png',
    title: 'Real-Time Sentiment Analysis',
    description: 'Created a Twitter sentiment analysis dashboard that visualizes real-time user emotions.',
    technologies: ['Python', 'Flask', 'NLTK'],
    longDescription: 'Built a real-time sentiment analysis system that processes social media data to gauge public opinion. The dashboard provides instant insights into customer sentiment trends and emotional responses.',
    demoUrl: 'https://demo.example.com/sentiment-analysis',
    achievements: [
      'Processes 10,000+ tweets per minute',
      'Achieved 89% sentiment classification accuracy',
      'Implemented automated alert system'
    ]
  },
  {
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800',
    title: 'Data Engineering Pipeline',
    description: 'Designed and implemented a scalable ETL pipeline for processing big data in real-time.',
    technologies: ['Apache Spark', 'Kafka', 'Airflow'],
    longDescription: 'Engineered a robust data pipeline capable of processing and analyzing large-scale data streams in real-time. The system handles data ingestion, transformation, and loading while maintaining data quality and consistency.',
    githubUrl: 'https://github.com/example/data-pipeline',
    achievements: [
      'Reduced data processing time by 60%',
      'Implemented automated data quality checks',
      'Scaled to handle 5TB of daily data'
    ]
  },
  {
    image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=800',
    title: 'Computer Vision Object Detection',
    description: 'Developed a deep learning model to detect and classify objects in images with YOLOv5.',
    technologies: ['Python', 'PyTorch', 'OpenCV'],
    longDescription: 'Implemented a state-of-the-art computer vision system for real-time object detection and classification. The model achieves high accuracy while maintaining efficient processing speeds.',
    demoUrl: 'https://demo.example.com/object-detection',
    githubUrl: 'https://github.com/example/object-detection',
    achievements: [
      'Achieved 95% detection accuracy',
      'Optimized for real-time processing',
      'Successfully deployed in production'
    ]
  },
  {
    image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=800',
    title: 'Stock Price Prediction',
    description: 'Built a LSTM-based time series model to predict stock market trends.',
    technologies: ['Python', 'TensorFlow', 'Pandas'],
    longDescription: 'Developed an advanced time series prediction model using LSTM neural networks to forecast stock market trends. The system incorporates multiple data sources and technical indicators to improve prediction accuracy.',
    githubUrl: 'https://github.com/example/stock-prediction',
    achievements: [
      'Achieved 78% directional accuracy',
      'Implemented automated trading signals',
      'Real-time market data integration'
    ]
  }
];
