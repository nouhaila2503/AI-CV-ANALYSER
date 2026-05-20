# AI Resume Analyzer - Full Stack Application

A modern full-stack application that analyzes resumes using AI/ML, built with **FastAPI**, **React**, **Tailwind CSS**, and **React Query**.

## 🚀 Features

- **AI-Powered Resume Analysis**: Upload PDF resumes and get instant analysis
- **Skills Recommendation**: Get personalized skill recommendations based on your field
- **Course Suggestions**: Receive curated course recommendations
- **Resume Scoring**: Get a detailed score with tips to improve your resume
- **Admin Dashboard**: View analytics and statistics with interactive charts
- **Clean Architecture**: Follows clean code principles with separation of concerns

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **SQLAlchemy**: ORM for database operations
- **MySQL**: Database
- **spaCy**: NLP for resume parsing
- **pyresparser**: Resume parsing library

### Frontend
- **React 18**: UI library
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **React Query**: Data fetching and caching
- **Recharts**: Data visualization
- **Lucide React**: Icons

## 📋 Prerequisites

- Python 3.9+
- Node.js 18+
- MySQL Server
- npm or yarn

## 🔧 Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd ai-resume-analyzer
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Install spaCy model
pip install https://github.com/explosion/spacy-models/releases/download/en_core_web_sm-2.3.1/en_core_web_sm-2.3.1.tar.gz

# Download NLTK data
python -c "import nltk; nltk.download('stopwords')"

# Configure database
# Edit backend/.env and update your MySQL credentials:
# DATABASE_URL=mysql+pymysql://root:your_password@localhost/cv_analyzer

# Create MySQL database
mysql -u root -p
CREATE DATABASE cv_analyzer;
EXIT;
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install
```

## 🚀 Running the Application

### Start Backend (Terminal 1)

```bash
cd backend
python -m app.main

# Or with uvicorn directly:
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will run on: http://localhost:8000

### Start Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

Frontend will run on: http://localhost:5173

## 📖 Usage

### User Flow
1. Navigate to http://localhost:5173
2. Click "User" in the navigation
3. Upload your resume (PDF format)
4. View detailed analysis with:
   - Resume score
   - Predicted career field
   - Current skills
   - Recommended skills
   - Course recommendations
   - Resume improvement tips

### Admin Flow
1. Click "Admin" in the navigation
2. View dashboard with:
   - Total users statistics
   - Field distribution chart
   - Experience level chart
   - User data table
   - Download data as CSV

## 📁 Project Structure

```
ai-resume-analyzer/
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI application
│   │   ├── database.py       # Database models and config
│   │   ├── schemas.py        # Pydantic schemas
│   │   └── services.py       # Business logic
│   ├── uploads/              # Temporary upload directory
│   ├── requirements.txt      # Python dependencies
│   └── .env                  # Environment variables
│
└── frontend/
    ├── src/
    │   ├── components/       # React components
    │   │   ├── UploadResume.jsx
    │   │   ├── ResumeAnalysis.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── services/
    │   │   └── api.js        # API calls with axios
    │   ├── App.jsx           # Main app component
    │   ├── main.jsx          # Entry point
    │   └── index.css         # Global styles
    ├── package.json
    ├── vite.config.js
    └── tailwind.config.js
```

## 🔑 API Endpoints

### User Endpoints
- `POST /api/analyze-resume` - Upload and analyze resume
  - Body: `multipart/form-data` with PDF file

### Admin Endpoints
- `GET /api/admin/users` - Get all analyzed resumes
- `GET /api/admin/stats` - Get statistics
- `DELETE /api/admin/users/{user_id}` - Delete user record

## 🎨 Key Features Implementation

### Clean Code Principles
- **Separation of Concerns**: Backend and frontend are completely separate
- **Single Responsibility**: Each component/service has one clear purpose
- **DRY (Don't Repeat Yourself)**: Reusable components and services
- **Meaningful Names**: Clear, descriptive variable and function names

### React Query Usage
- Automatic caching and refetching
- Loading and error states management
- Optimistic updates

### Tailwind CSS
- Utility-first approach
- Responsive design
- Custom color palette
- Consistent spacing and sizing

## 🌐 Deployment

### Backend (Railway, Render, or AWS)
1. Set environment variables
2. Install dependencies
3. Run migrations
4. Start server with `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### Frontend (Vercel or Netlify)
1. Build: `npm run build`
2. Deploy `dist` folder
3. Set API URL in environment variables

## 🐛 Troubleshooting

### Common Issues

**Backend won't start:**
- Check MySQL is running
- Verify database credentials in `.env`
- Ensure all Python packages are installed

**Frontend can't connect to backend:**
- Check backend is running on port 8000
- Verify CORS settings in `main.py`
- Check API URL in `api.js`

**Resume parsing fails:**
- Ensure spaCy model is installed
- Check PDF is not corrupted
- Verify NLTK data is downloaded

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Multiple language support
- [ ] Resume templates
- [ ] Job matching algorithm
- [ ] Email notifications
- [ ] LinkedIn integration

## 👨‍💻 Development

### Code Style
- Backend: Follow PEP 8
- Frontend: Use ESLint and Prettier
- Components: Functional components with hooks
- State Management: React Query for server state

### Testing
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

## 📄 License

This project is created for educational purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ using FastAPI, React, Tailwind CSS, and React Query**
