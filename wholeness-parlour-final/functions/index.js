const functions = require('firebase-functions');
const admin = require('firebase-admin');
admin.initializeApp();
const db = admin.firestore();

// Callable function to seed master admin role for an existing user UID or email.
exports.seedMasterAdmin = functions.https.onRequest(async (req, res) => {
  // This endpoint expects { email } in body and requires admin SDK credentials (use only during setup)
  const { email } = req.body || {};
  if(!email) return res.status(400).send('Missing email');
  try{
    const users = await admin.auth().getUsers([{email}]);
    // get user by email
    let userRecord = null;
    if(users && users.users && users.users.length>0) userRecord = users.users[0];
    if(!userRecord) return res.status(404).send('User not found in Auth. Create user first.');
    await db.collection('users').doc(userRecord.uid).set({ email: userRecord.email, name: userRecord.displayName || '', role: 'admin', createdAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
    return res.status(200).send('Admin seeded');
  }catch(err){ console.error(err); return res.status(500).send(err.message); }
});
