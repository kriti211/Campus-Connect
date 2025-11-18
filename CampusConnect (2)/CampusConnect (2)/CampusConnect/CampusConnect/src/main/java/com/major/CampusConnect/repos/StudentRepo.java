package com.major.CampusConnect.repos;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.major.CampusConnect.model.Student;

@Repository
public interface StudentRepo extends JpaRepository<Student, Integer> {

	Optional<Student> findByEmail(String email);

	void deleteById(Long id);

	Optional<Student> findById(Long id);

	Student findByEmailAndPassword(String email, String password);
	
	@Query("SELECT s FROM Student s WHERE " +
	           "LOWER(s.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
	           "LOWER(s.skills) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
	           "LOWER(s.college) LIKE LOWER(CONCAT('%', :keyword, '%'))")
	    List<Student> searchByKeyword(@Param("keyword") String keyword);
}
