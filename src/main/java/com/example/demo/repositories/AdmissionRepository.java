package com.example.demo.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entities.Admission;

@Repository
public interface AdmissionRepository extends JpaRepository<Admission, Long> {
	boolean existsByStudent_Id(Long studentId);
	
	Optional<Admission> findByAdmissionNumber(String admissionNumber);
	
	Optional<Admission> findByStudent_Email(String email);
	
	Optional<Admission> findByStudent_Id(Long studentId);
}
