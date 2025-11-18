package com.major.CampusConnect.services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.major.CampusConnect.model.Student;
import com.major.CampusConnect.repos.StudentRepo;

@Service
public class StudentService {

    private final StudentRepo repo;

    public StudentService(StudentRepo repo) {
        this.repo = repo;
    }

    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    public Student getStudentById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public Optional<Student> getStudentByEmail(String email) {
        return repo.findByEmail(email);
    }

    public Student updateStudent(Long id, Student updatedStudent) {
        return repo.findById(id).map(student -> {
            student.setName(updatedStudent.getName());
            student.setEmail(updatedStudent.getEmail());
            student.setPassword(updatedStudent.getPassword());
            student.setRole(updatedStudent.getRole());
            student.setCollege(updatedStudent.getCollege());
            student.setSkills(updatedStudent.getSkills());
            student.setCgpa(updatedStudent.getCgpa());
            return repo.save(student);
        }).orElse(null);
    }

    public void deleteStudent(Long id) {
        repo.deleteById(id);
    }

	public Student createStudent(Student student) {
		// TODO Auto-generated method stub
		 return repo.save(student);
	}
	
	public Student checkLogin(Student student) {
		Student stu =repo.findByEmailAndPassword(student.getEmail(),student.getPassword());
		if(stu!=null) {
			return stu;
		}else {
			return null;
		}
	}
	
	 public List<Student> searchStudents(String keyword) {
	        return repo.searchByKeyword(keyword);
	    }
}
