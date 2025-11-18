package com.major.CampusConnect.Controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


import com.major.CampusConnect.model.Student;
import com.major.CampusConnect.services.StudentService;


@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {
	
	 private final StudentService service;

	    public StudentController(StudentService service) {
	        this.service = service;
	    }

	    @PostMapping("/register")
	    public Student createStudent(@RequestBody Student student) {
	        return service.createStudent(student);
	    }
	    
	    @PostMapping("/login")
		public Student login(@RequestBody Student student) {
			Student stu = service.checkLogin(student);
			if(stu!=null) {
				System.out.println("Login Success");
				return stu;
			}else {
				return null;
			}
		}

	    @GetMapping("/list")
	    public List<Student> getAllStudents() {
	        return service.getAllStudents();
	    }

	    @GetMapping("/{id}")
	    public Student getStudentById(@PathVariable Long id) {
	        return service.getStudentById(id);
	    }

	    @GetMapping("/email/{email}")
	    public Student getStudentByEmail(@PathVariable String email) {
	        return service.getStudentByEmail(email).orElse(null);
	    }

	    @PutMapping("/{id}")
	    public Student updateStudent(@PathVariable Long id, @RequestBody Student student) {
	        return service.updateStudent(id, student);
	    }

	    @DeleteMapping("/{id}")
	    public void deleteStudent(@PathVariable Long id) {
	        service.deleteStudent(id);
	    }
	    
	    @GetMapping("/search")
	    public ResponseEntity<List<Student>> searchStudents(@RequestParam String keyword) {
	        List<Student> results = service.searchStudents(keyword);
	        return ResponseEntity.ok(results);
	    }

	
}
